import { useEffect, useState } from "react";
import { ClipboardList, Wallet } from "lucide-react";

import AdminLayout from "../layouts/AdminLayout";

import { listarTodosPedidos } from "../services/pedidoService";
import {
  formatarData,
  formatarPreco,
  rotuloMetodo,
  rotuloRecebimento,
} from "../utils/formatacao";

function AdminPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let ativo = true;

    async function carregarPedidos() {
      try {
        const lista = await listarTodosPedidos();

        if (ativo) {
          setPedidos(lista);
          setErro("");
        }
      } catch (e) {
        if (ativo) setErro(e.message);
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    carregarPedidos();

    // Atualiza a lista a cada 15 segundos para mostrar vendas novas
    const intervalo = setInterval(carregarPedidos, 15000);

    return () => {
      ativo = false;
      clearInterval(intervalo);
    };
  }, []);

  const faturamento = pedidos.reduce(
    (soma, pedido) => soma + Number(pedido.total),
    0
  );

  const indicadores = [
    {
      titulo: "Total de pedidos",
      valor: pedidos.length,
      icone: ClipboardList,
      cor: "bg-green-50 text-primary",
    },
    {
      titulo: "Faturamento",
      valor: formatarPreco(faturamento),
      icone: Wallet,
      cor: "bg-green-100 text-green-700",
    },
  ];

  return (
    <AdminLayout>

      {/* Título */}
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-text-primary">
          Pedidos
        </h2>

        <p className="text-text-secondary mt-2">
          Acompanhe as vendas realizadas na sua floricultura.
        </p>
      </div>

      {/* Indicadores */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

        {indicadores.map(({ titulo, valor, icone: Icone, cor }) => (
          <div
            key={titulo}
            className="bg-white border border-gray-200 rounded-xl p-5 flex items-center gap-4 shadow-sm"
          >

            <div className={`p-3 rounded-lg ${cor}`}>
              <Icone size={26} />
            </div>

            <div>
              <p className="text-sm text-text-secondary">
                {titulo}
              </p>

              <p className="text-3xl font-semibold text-text-primary mt-1">
                {valor}
              </p>
            </div>

          </div>
        ))}

      </div>

      {erro && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {erro}
        </div>
      )}

      <section className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

        <div className="p-5 sm:p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-text-primary">
            Pedidos realizados
          </h3>
        </div>

        {carregando ? (
          <p className="p-6 text-sm text-text-secondary">
            Carregando pedidos...
          </p>
        ) : pedidos.length === 0 ? (
          <p className="p-6 text-sm text-text-secondary">
            Nenhum pedido realizado até o momento.
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-sm text-left">

              <thead className="bg-background text-text-secondary">
                <tr>
                  <th className="px-5 py-3 font-medium">Pedido</th>
                  <th className="px-5 py-3 font-medium">Cliente</th>
                  <th className="px-5 py-3 font-medium">Data</th>
                  <th className="px-5 py-3 font-medium">Itens</th>
                  <th className="px-5 py-3 font-medium">Recebimento</th>
                  <th className="px-5 py-3 font-medium">Pagamento</th>
                  <th className="px-5 py-3 font-medium">Total</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {pedidos.map((pedido) => (
                  <tr key={pedido.id} className="align-top">

                    <td className="px-5 py-4 font-semibold">
                      #{pedido.id}
                    </td>

                    <td className="px-5 py-4">
                      {pedido.clienteNome || `Cliente #${pedido.usuarioId}`}
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      {formatarData(pedido.criadoEm)}
                    </td>

                    <td className="px-5 py-4">
                      {pedido.itens.map((item) => (
                        <p key={item.id}>
                          {item.quantidade}x {item.nome}
                        </p>
                      ))}
                    </td>

                    <td className="px-5 py-4">
                      <p>{rotuloRecebimento(pedido.recebimento)}</p>

                      {pedido.recebimento === "entrega" && (
                        <p className="text-xs text-text-secondary mt-1">
                          {pedido.rua}, {pedido.numero} - {pedido.bairro}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      {rotuloMetodo(pedido.metodo)}
                    </td>

                    <td className="px-5 py-4 font-semibold text-primary whitespace-nowrap">
                      {formatarPreco(pedido.total)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          pedido.status === "PAGO"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {pedido.status === "PAGO" ? "Pago" : pedido.status}
                      </span>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

      </section>

    </AdminLayout>
  );
}

export default AdminPedidos;
