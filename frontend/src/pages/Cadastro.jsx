
import { useState } from "react";
import { Link } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";
import { cadastrar } from "../services/authService";
import {
  validarNome,
  validarEmail,
  validarSenha,
  validarConfirmacaoSenha,
} from "../utils/validacoes";

function Cadastro() {
  const [dados, setDados] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmacaoSenha: "",
  });

  const [mensagem, setMensagem] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setDados((anterior) => ({
      ...anterior,
      [name]: value,
    }));

    setMensagem("");
  }

  const nomeValido = validarNome(dados.nome);
  const emailValido = validarEmail(dados.email);
  const senhaValida = validarSenha(dados.senha);

  const confirmacaoValida = validarConfirmacaoSenha(
    dados.senha,
    dados.confirmacaoSenha
  );

  const formularioValido =
    nomeValido &&
    emailValido &&
    senhaValida &&
    confirmacaoValida;

async function handleSubmit(event) {
  event.preventDefault();

  if (!formularioValido) return;

  try {
    const resposta = await cadastrar(dados.nome, dados.email, dados.senha);
    setMensagem(resposta.mensagem);
  } catch (erro) {
    setMensagem(erro.message);
  }
}

  return (
    <AuthLayout>
      <h1 className="text-2xl font-semibold text-text-primary">
        Crie sua conta
      </h1>

      <p className="mt-2 text-sm text-text-secondary">
        Preencha seus dados para começar.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-4"
      >
        <AuthInput
          label="Nome completo"
          name="nome"
          placeholder="Digite seu nome completo"
          value={dados.nome}
          onChange={handleChange}
          error={
            dados.nome.length > 0 && !nomeValido
              ? "Informe pelo menos 3 caracteres."
              : ""
          }
          required
        />

        <AuthInput
          label="E-mail"
          name="email"
          type="email"
          placeholder="Digite seu e-mail"
          value={dados.email}
          onChange={handleChange}
          error={
            dados.email.length > 0 && !emailValido
              ? "Informe um e-mail válido."
              : ""
          }
          required
        />

        <AuthInput
          label="Senha"
          name="senha"
          type="password"
          placeholder="Crie uma senha"
          value={dados.senha}
          onChange={handleChange}
          error={
            dados.senha.length > 0 && !senhaValida
              ? "A senha deve possuir pelo menos 8 caracteres."
              : ""
          }
          required
        />

        <AuthInput
          label="Confirme sua senha"
          name="confirmacaoSenha"
          type="password"
          placeholder="Digite sua senha novamente"
          value={dados.confirmacaoSenha}
          onChange={handleChange}
          error={
            dados.confirmacaoSenha.length > 0 && !confirmacaoValida
              ? "As senhas não coincidem."
              : ""
          }
          required
        />

        <p className="text-xs text-text-secondary">
          Utilize uma senha com pelo menos 8 caracteres.
        </p>

        <AuthButton disabled={!formularioValido}>
          Criar conta
        </AuthButton>

        {mensagem && (
          <p role="status" className="text-center text-sm text-primary">
            {mensagem}
          </p>
        )}
      </form>

      <div className="my-6 border-t border-gray-200" />

      <p className="text-center text-sm text-text-secondary">
        Já possui uma conta?{" "}
        <Link
          to="/login"
          className="font-medium text-primary hover:underline"
        >
          Faça login
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Cadastro;
