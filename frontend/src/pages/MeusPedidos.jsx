import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  PackageOpen,
  Store,
  Truck,
} from "lucide-react";

import MainLayout from "../layouts/MainLayout";

import { listarMeusPedidos } from "../services/pedidoService";
import { obterSessao } from "../services/sessao";
import {
  formatarData,
  formatarPreco,
  rotuloMetodo,
} from "../utils/formatacao";

function MeusPedidos() {
  const usuarioId = obterSessao()?.id;

  const [pedidos, setPedidos] = useState([]);
  const [carregando, setCarregando] = useState(Boolean(usuarioId));
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!usuarioId) return;

    let ativo = true;

    listarMeusPedidos(usuarioId)
      .then((lista) => {
        if (ativo) setPedidos(lista);
      })
      .catch((e) => {
        if (ativo) setErro(e.message);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [usuarioId]);

  return (
    <MainLayout>

      {/* Título */}
      <div className="mb-8">

        <Link
          to="/loja"
          className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-5"
        >
          <ArrowLeft size={17} />
          Voltar para a loja
        </Link>

        <h2 className="text-3xl font-semibold">
          Meus pedidos
        </h2>

        <p className="text-text-secondary mt-2">
          Acompanhe as compras que você já realizou.
        </p>

      </div>

      {!usuarioId && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          Não foi possível identificar sua conta. Saia e entre novamente.
        </div>
      )}

      {erro && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {erro}
        </div>
      )}

      {carregando && (
        <p className="text-sm text-text-secondary">
          Carregando pedidos...
        </p>
      )}

      {/* Sem pedidos */}
      {usuarioId && !carregando && !erro && pedidos.length === 0 && (
        <div className="bg-white border border-gray-200 rounded-xl py-20 px-6 flex flex-col items-center text-center">

          <PackageOpen
            size={64}
            strokeWidth={1.3}
            className="text-primary/40 mb-5"
          />

          <h3 className="text-xl font-semibold">
            Você ainda não fez nenhum pedido
          </h3>

          <p className="text-sm text-text-secondary mt-2">
            Quando você comprar, seus pedidos aparecerão aqui.
          </p>

          <Link
            to="/loja"
            className="mt-6 bg-gold hover:bg-gold-dark rounded-md px-6 py-3 font-medium text-sm"
          >
            Explorar produtos
          </Link>

        </div>
      )}

      {/* Lista de pedidos */}
      <div className="flex flex-col gap-6">

        {pedidos.map((pedido) => (

          <article
            key={pedido.id}
            className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
          >

            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-gray-200 bg-background">

              <div>
                <p className="font-semibold">
                  Pedido #{pedido.id}
                </p>

                <p className="text-xs text-text-secondary mt-1">
                  {formatarData(pedido.criadoEm)}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  pedido.status === "PAGO"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {pedido.status === "PAGO" ? "Pago" : pedido.status}
              </span>

            </div>

            <div className="px-6 py-5">

              <ul className="divide-y divide-gray-100">

                {pedido.itens.map((item) => (
                  <li
                    key={item.id}
                    className="flex justify-between gap-4 py-3 text-sm"
                  >
                    <span>
                      {item.quantidade}x {item.nome}
                    </span>

                    <span className="font-medium whitespace-nowrap">
                      {formatarPreco(item.precoUnitario * item.quantidade)}
                    </span>
                  </li>
                ))}

              </ul>

              <div className="mt-4 flex items-start gap-3 text-sm text-text-secondary">

                {pedido.recebimento === "entrega" ? (
                  <>
                    <Truck size={20} className="text-primary shrink-0" />

                    <p>
                      Entrega em {pedido.rua}, {pedido.numero} - {pedido.bairro}
                      {pedido.complemento ? ` (${pedido.complemento})` : ""}
                    </p>
                  </>
                ) : (
                  <>
                    <Store size={20} className="text-primary shrink-0" />

                    <p>Retirada na loja</p>
                  </>
                )}

              </div>

            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-gray-200">

              <span className="text-sm text-text-secondary">
                Pagamento: {rotuloMetodo(pedido.metodo)}
              </span>

              <span className="font-bold text-primary">
                Total: {formatarPreco(pedido.total)}
              </span>

            </div>

          </article>

        ))}

      </div>

    </MainLayout>
  );
}

export default MeusPedidos;
