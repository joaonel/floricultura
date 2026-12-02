
require("dotenv").config();

const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const PORT = process.env.PORT || 8081;
const DB_NAME = process.env.DB_NAME || "floricultura_produtos";

const config = {
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD,
  decimalNumbers: true,

  ssl: process.env.DB_SSL === "true"
    ? { rejectUnauthorized: false }
    : undefined,
};

let db;

async function iniciarBanco() {
  const conexao = await mysql.createConnection(config);

  await conexao.query(
    "CREATE DATABASE IF NOT EXISTS ??",
    [DB_NAME]
  );

  await conexao.end();

  db = mysql.createPool({
    ...config,
    database: DB_NAME,
  });

  await db.query(`
    CREATE TABLE IF NOT EXISTS produtos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nome VARCHAR(255) NOT NULL,
      descricao TEXT,
      categoria VARCHAR(100) NOT NULL,
      preco DECIMAL(10,2) NOT NULL,
      estoque INT NOT NULL,
      imagem LONGTEXT
    )
  `);
}

function dadosValidos(dados) {
  return (
    typeof dados.nome === "string" &&
    dados.nome.trim() !== "" &&
    typeof dados.categoria === "string" &&
    dados.categoria.trim() !== "" &&
    dados.preco != null &&
    Number.isFinite(Number(dados.preco)) &&
    Number(dados.preco) >= 0 &&
    Number(dados.preco) <= 99999999.99 &&
    dados.estoque != null &&
    Number.isInteger(Number(dados.estoque)) &&
    Number(dados.estoque) >= 0
  );
}

// Listar produtos
app.get("/api/produtos", async (req, res) => {
  const [produtos] = await db.query(
    "SELECT * FROM produtos ORDER BY id DESC"
  );

  res.json(produtos);
});

// Buscar produto pelo ID
app.get("/api/produtos/:id", async (req, res) => {
  const [produtos] = await db.query(
    "SELECT * FROM produtos WHERE id = ?",
    [req.params.id]
  );

  if (produtos.length === 0) {
    return res.status(404).json({
      mensagem: "Produto não encontrado.",
    });
  }

  res.json(produtos[0]);
});

// Cadastrar produto
app.post("/api/produtos", async (req, res) => {
  if (!dadosValidos(req.body)) {
    return res.status(400).json({
      mensagem: "Dados do produto inválidos.",
    });
  }

  const {
    nome,
    descricao,
    categoria,
    preco,
    estoque,
    imagem,
  } = req.body;

  const [resultado] = await db.query(
    `INSERT INTO produtos
     (nome, descricao, categoria, preco, estoque, imagem)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      nome,
      descricao || "",
      categoria,
      preco,
      estoque,
      imagem || "",
    ]
  );

  const [produtos] = await db.query(
    "SELECT * FROM produtos WHERE id = ?",
    [resultado.insertId]
  );

  res.status(201).json(produtos[0]);
});

// Atualizar produto
app.put("/api/produtos/:id", async (req, res) => {
  if (!dadosValidos(req.body)) {
    return res.status(400).json({
      mensagem: "Dados do produto inválidos.",
    });
  }

  const {
    nome,
    descricao,
    categoria,
    preco,
    estoque,
    imagem,
  } = req.body;

  const [resultado] = await db.query(
    `UPDATE produtos SET
      nome = ?,
      descricao = ?,
      categoria = ?,
      preco = ?,
      estoque = ?,
      imagem = ?
     WHERE id = ?`,
    [
      nome,
      descricao || "",
      categoria,
      preco,
      estoque,
      imagem || "",
      req.params.id,
    ]
  );

  if (resultado.affectedRows === 0) {
    return res.status(404).json({
      mensagem: "Produto não encontrado.",
    });
  }

  res.json({
    mensagem: "Produto atualizado com sucesso!",
  });
});

// Excluir produto
app.delete("/api/produtos/:id", async (req, res) => {
  const [resultado] = await db.query(
    "DELETE FROM produtos WHERE id = ?",
    [req.params.id]
  );

  if (resultado.affectedRows === 0) {
    return res.status(404).json({
      mensagem: "Produto não encontrado.",
    });
  }

  res.json({
    mensagem: "Produto excluído com sucesso!",
  });
});

// Baixar estoque após uma compra
app.post("/api/produtos/baixar-estoque", async (req, res) => {
  const { itens } = req.body;

  if (!Array.isArray(itens) || itens.length === 0) {
    return res.status(400).json({
      mensagem: "Itens inválidos.",
    });
  }

  const conexao = await db.getConnection();

  try {
    await conexao.beginTransaction();

    for (const item of itens) {
      if (
        !Number.isInteger(item.id) ||
        !Number.isInteger(item.quantidade) ||
        item.quantidade <= 0 ||
        !Number.isFinite(Number(item.preco))
      ) {
        await conexao.rollback();

        return res.status(400).json({
          mensagem: "Item inválido.",
        });
      }

      const [resultado] = await conexao.query(
        `UPDATE produtos
         SET estoque = estoque - ?
         WHERE id = ?
         AND estoque >= ?
         AND preco = ?`,
        [
          item.quantidade,
          item.id,
          item.quantidade,
          item.preco,
        ]
      );

      if (resultado.affectedRows === 0) {
        await conexao.rollback();

        return res.status(409).json({
          mensagem: "Preço ou estoque alterado.",
        });
      }
    }

    await conexao.commit();

    res.json({
      mensagem: "Estoque atualizado com sucesso!",
    });
  } catch (erro) {
    await conexao.rollback();
    throw erro;
  } finally {
    conexao.release();
  }
});

app.use((erro, req, res, next) => {
  console.error(erro);

  res.status(500).json({
    mensagem: "Erro interno do servidor.",
  });
});

iniciarBanco()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Produto-service rodando na porta ${PORT}`);
    });
  })
  .catch((erro) => {
    console.error("Erro ao iniciar o banco:", erro.message);
    process.exit(1);
  });
