
import { useCarrinho } from "../../contexts/CarrinhoContext";

function ResumoPedido({ frete = 0, children }) {
  const { quantidadeTotal, valorTotal } = useCarrinho();

  function formatarPreco(valor) {
    return Number(valor).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  return (
    <aside className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm h-fit">

      <h2 className="text-xl font-semibold mb-6">
        Resumo do pedido
      </h2>

      <div className="flex flex-col gap-4 text-sm">

        <div className="flex justify-between gap-2">
          <span className="text-text-secondary">
            Subtotal ({quantidadeTotal} itens)
          </span>

          <span className="font-medium">
            {formatarPreco(valorTotal)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-text-secondary">
            Entrega
          </span>

          <span className="font-medium text-primary">
            {frete === 0 ? "Grátis" : formatarPreco(frete)}
          </span>
        </div>

      </div>

      <div className="border-t border-gray-200 my-6" />

      <div className="flex items-center justify-between gap-2">

        <span className="font-semibold">
          Total
        </span>

        <span className="text-2xl font-bold text-primary">
          {formatarPreco(valorTotal + frete)}
        </span>

      </div>

      <div className="mt-6 flex flex-col gap-4">
        {children}
      </div>

    </aside>
  );
}

export default ResumoPedido;
