
function AuthButton({
  children,
  disabled = false,
  loading = false,
  type = "submit",
  onClick,
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`w-full rounded-md py-3 px-4
        font-semibold text-sm transition-all duration-200
        ${
          disabled || loading
            ? "bg-disabled text-text-secondary cursor-not-allowed"
            : "bg-gold text-text-primary hover:bg-gold-dark active:scale-[0.98]"
        }`}
    >
      {loading ? "Aguarde..." : children}
    </button>
  );
}

export default AuthButton;
