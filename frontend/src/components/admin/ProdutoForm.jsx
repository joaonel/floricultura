
import { useEffect, useState } from "react";
import { X, ImagePlus } from "lucide-react";

import AuthInput from "../auth/AuthInput";
import AuthButton from "../auth/AuthButton";

function ProdutoForm({ produto, onSalvar, onFechar }) {
  const [dados, setDados] = useState({
    nome: produto?.nome ?? "",
    categoria: produto?.categoria ?? "Plantas",
    preco: produto?.preco ?? "",
    estoque: produto?.estoque ?? "",
    descricao: produto?.descricao ?? "",
    imagem: produto?.imagem ?? "",
  });

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        onFechar();
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onFechar]);

  function handleChange(event) {
    const { name, value } = event.target;

    setDados((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  const nomeValido = dados.nome.trim().length >= 3;

  const precoValido =
    String(dados.preco).trim() !== "" &&
    Number.isFinite(Number(dados.preco)) &&
    Number(dados.preco) > 0;

  const estoqueValido =
    String(dados.estoque).trim() !== "" &&
    Number.isInteger(Number(dados.estoque)) &&
    Number(dados.estoque) >= 0;

  const imagemValida =
    dados.imagem.trim() === "" ||
    /^https?:\/\/\S+$/i.test(dados.imagem.trim());

  const formularioValido =
    nomeValido &&
    precoValido &&
    estoqueValido &&
    imagemValida;

  function handleSubmit(event) {
    event.preventDefault();

    if (!formularioValido) return;

    onSalvar({
      ...dados,
      nome: dados.nome.trim(),
      descricao: dados.descricao.trim(),
      imagem: dados.imagem.trim(),
      preco: Number(dados.preco),
      estoque: Number(dados.estoque),
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4 backdrop-blur-xs"
      onClick={onFechar}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="produto-form-titulo"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-xl"
      >

        {/* Cabeçalho do modal */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">

          <div>
            <h2
              id="produto-form-titulo"
              className="text-xl font-semibold text-text-primary"
            >
              {produto ? "Editar produto" : "Adicionar produto"}
            </h2>

            <p className="text-sm text-text-secondary mt-1">
              Preencha as informações do produto.
            </p>
          </div>

          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar formulário"
            className="text-gray-500 hover:text-primary"
          >
            <X size={24} />
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 flex flex-col gap-4"
        >

          {/* Imagem */}
          <div className="h-36 rounded-lg border border-dashed border-primary/40 bg-background flex items-center justify-center overflow-hidden">

            {dados.imagem && imagemValida ? (
              <img
                src={dados.imagem}
                alt="Prévia do produto"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-text-secondary">
                <ImagePlus size={32} />
                <span className="text-sm">
                  Prévia da imagem
                </span>
              </div>
            )}

          </div>

          <AuthInput
            label="Nome do produto"
            name="nome"
            value={dados.nome}
            onChange={handleChange}
            placeholder="Ex.: Orquídea"
            required
          />

          {/* Categoria */}
          <div className="border border-primary rounded-md px-3 py-2">

            <label
              htmlFor="categoria"
              className="block text-xs font-medium text-primary"
            >
              Categoria *
            </label>

            <select
              id="categoria"
              name="categoria"
              value={dados.categoria}
              onChange={handleChange}
              className="w-full bg-transparent text-sm outline-none pt-1"
            >
              <option value="Plantas">Plantas</option>
              <option value="Flores">Flores</option>
              <option value="Jardinagem">Jardinagem</option>
            </select>

          </div>

          {/* Preço e estoque */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <AuthInput
                min="0.01"
                step="0.01"
              label="Preço (R$)"
              name="preco"
              type="number"
              value={dados.preco}
              onChange={handleChange}
              placeholder="0,00"
              error={
                dados.preco !== "" && !precoValido
                  ? "Informe um preço válido."
                  : ""
              }
              required
            />

            <AuthInput
                min="0"
                step="1"
              label="Quantidade em estoque"
              name="estoque"
              type="number"
              value={dados.estoque}
              onChange={handleChange}
              placeholder="0"
              error={
                dados.estoque !== "" && !estoqueValido
                  ? "Informe uma quantidade inteira válida."
                  : ""
              }
              required
            />

          </div>

          {/* Descrição */}
          <div className="border border-primary rounded-md px-3 py-2">

            <label
              htmlFor="descricao"
              className="block text-xs font-medium text-primary"
            >
              Descrição
            </label>

            <textarea
              id="descricao"
              name="descricao"
              value={dados.descricao}
              onChange={handleChange}
              placeholder="Descreva o produto..."
              rows={3}
              className="w-full text-sm outline-none resize-none pt-2"
            />

          </div>

          <AuthInput
            label="URL da imagem (opcional)"
            name="imagem"
            type="url"
            value={dados.imagem}
            onChange={handleChange}
            placeholder="https://..."
            error={
              !imagemValida
                ? "Informe uma URL válida."
                : ""
            }
          />

          {/* Botões */}
          <div className="flex gap-3 mt-3">

            <button
              type="button"
              onClick={onFechar}
              className="flex-1 border border-gray-300 rounded-md py-3 text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              Cancelar
            </button>

            <div className="flex-1">
              <AuthButton disabled={!formularioValido}>
                {produto ? "Salvar alterações" : "Adicionar produto"}
              </AuthButton>
            </div>

          </div>

        </form>
      </section>
    </div>
  );
}

export default ProdutoForm;
