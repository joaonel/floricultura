
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";

import { validarEmail } from "../utils/validacoes";

function RecuperarSenha() {
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  const emailValido = validarEmail(email);

  function handleSubmit(event) {
    event.preventDefault();

    if (!emailValido) return;

    // Integração com o microserviço futuramente
    setMensagem(
      "E-mail validado. O serviço de recuperação ainda não está integrado."
    );
  }

  return (
    <AuthLayout>
      <h1 className="text-2xl font-semibold text-text-primary">
        Recuperar senha
      </h1>

      <p className="mt-2 text-sm text-text-secondary leading-relaxed">
        Informe o e-mail cadastrado na sua conta para receber
        as instruções de recuperação de senha.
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

        <AuthButton disabled={!emailValido}>
          Enviar instruções
        </AuthButton>

        {mensagem && (
          <div
            role="status"
            className="rounded-md border border-primary/20 bg-primary/5 p-3"
          >
            <p className="text-sm text-primary">
              {mensagem}
            </p>
          </div>
        )}
      </form>

      <div className="my-6 border-t border-gray-200" />

      <Link
        to="/login"
        className="flex items-center justify-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft size={16} />
        Voltar para o login
      </Link>
    </AuthLayout>
  );
}

export default RecuperarSenha;
