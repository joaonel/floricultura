import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function AuthInput({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  ...props
}) {
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const campoSenha = type === "password";

  return (
    <div className="w-full">

      <div
        className={`relative rounded-md border bg-surface transition-all
          focus-within:ring-1
          ${
            error
              ? "border-red-500 focus-within:ring-red-500"
              : "border-primary focus-within:ring-primary"
          }`}
      >
        <label
          htmlFor={name}
          className="block px-3 pt-2 text-xs font-medium text-primary"
        >
          {label}
          {required && (
            <span className="ml-0.5 text-red-500">*</span>
          )}
        </label>

        <input
          {...props}
          id={name}
          name={name}
          type={campoSenha && mostrarSenha ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`w-full bg-transparent px-3 pb-2 pt-1
            text-sm text-text-primary outline-none
            placeholder:text-gray-400
            ${campoSenha ? "pr-11" : ""}`}
        />

        {campoSenha && (
          <button
            type="button"
            onClick={() => setMostrarSenha(!mostrarSenha)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-primary"
            aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
          >
            {mostrarSenha ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>

      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}

export default AuthInput;
