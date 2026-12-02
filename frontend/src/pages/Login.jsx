import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { entrar } from "../services/authService";
import { salvarSessao, rotaInicial } from "../services/sessao";

import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";

import { validarEmail } from "../utils/validacoes";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const emailValido = validarEmail(email);
  const formularioValido = emailValido && senha.length > 0;

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formularioValido) return;

    try {
      const resposta = await entrar(email, senha);

      salvarSessao({
        id: resposta.id,
        nome: resposta.nome,
        perfil: resposta.perfil,
      });

      navigate(rotaInicial(resposta.perfil), { replace: true });
    } catch (erro) {
      setMensagem(erro.message);
    }
  }

  return (
    <AuthLayout>
      <h1 className="text-2xl font-semibold text-text-primary">
        Olá, seja bem-vindo!
      </h1>

      <p className="mt-2 text-sm text-text-secondary">
        Entre na sua conta para continuar.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-4"
      >
        <AuthInput
          label="E-mail"
          name="email"
          type="email"
          placeholder="Digite seu e-mail"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setMensagem("");
          }}
          error={
            email.length > 0 && !emailValido
              ? "Informe um e-mail válido."
              : ""
          }
          required
        />

        <AuthInput
          label="Senha"
          name="senha"
          type="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(e) => {
            setSenha(e.target.value);
            setMensagem("");
          }}
          required
        />

        <Link
          to="/recuperar-senha"
          className="self-end text-sm text-primary hover:underline"
        >
          Esqueci minha senha
        </Link>

        <AuthButton disabled={!formularioValido}>
          Entrar
        </AuthButton>

        {mensagem && (
          <p role="status" className="text-center text-sm text-primary">
            {mensagem}
          </p>
        )}
      </form>

      <div className="my-6 border-t border-gray-200" />

      <p className="text-center text-sm text-text-secondary">
        Ainda não tem uma conta?{" "}
        <Link
          to="/cadastro"
          className="font-medium text-primary hover:underline"
        >
          Cadastre-se
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
