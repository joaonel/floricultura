import { useState } from "react";

import {
  Link,
  Navigate,
  useLocation,
} from "react-router-dom";

import {
  ArrowLeft,
  CreditCard,
  QrCode,
  Lock,
  CheckCircle2,
  Truck,
  Store,
} from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import ResumoPedido from "../components/loja/ResumoPedido";
import AuthButton from "../components/auth/AuthButton";

import { useCarrinho } from "../contexts/CarrinhoContext";
<<<<<<< HEAD
import { criarPedido } from "../services/pedidoService";
import { obterSessao } from "../services/sessao";
=======
import { baixarEstoque } from "../services/produtoService";
>>>>>>> origin/main

function Pagamento() {
  const location = useLocation();

  const {
    itens,
<<<<<<< HEAD
    limparCarrinho,
  } = useCarrinho();

  const sessao = obterSessao();

  const [metodo, setMetodo] = useState("");
  const [pedido, setPedido] = useState(null);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
=======
    valorTotal,
    limparCarrinho,
  } = useCarrinho();

  const [metodo, setMetodo] = useState("");
  const [pedido, setPedido] = useState(null);
  const [erro, setErro] = useState("");
>>>>>>> origin/main

  const dadosCheckout = location.state;

  const frete = dadosCheckout?.frete ?? 0;

  function formatarPreco(valor) {
    return Number(valor).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

<<<<<<< HEAD
  async function confirmarPagamento() {
    if (!metodo || itens.length === 0 || !dadosCheckout || enviando) {
      return;
    }

    if (!sessao?.id) {
      setErro("Não foi possível identificar sua conta. Saia e entre novamente.");
=======
  function confirmarPagamento() {
    if (!metodo || itens.length === 0 || !dadosCheckout) {
      return;
    }

    const estoqueAtualizado = baixarEstoque(itens);

    if (!estoqueAtualizado) {
      setErro(
        "Algum produto teve seu preço ou estoque alterado. Revise os itens do carrinho antes de continuar."
      );
>>>>>>> origin/main

      return;
    }

<<<<<<< HEAD
    setEnviando(true);
    setErro("");

    try {
      // O servidor confere preços e estoque, calcula o total e registra o pedido
      const criado = await criarPedido({
        usuarioId: sessao.id,
        clienteNome: sessao.nome,
        recebimento: dadosCheckout.recebimento,
        endereco:
          dadosCheckout.recebimento === "entrega"
            ? dadosCheckout.endereco
            : null,
        metodo,
        itens: itens.map(({ id, quantidade }) => ({
          produtoId: id,
          quantidade,
        })),
      });

      setPedido({
        id: criado.id,
        metodo: criado.metodo,
        total: criado.total,
        recebimento: criado.recebimento,
      });

      limparCarrinho();
    } catch (e) {
      setErro(e.message);
    } finally {
      setEnviando(false);
    }
=======
    const novoPedido = {
      id: crypto.randomUUID().slice(0, 8).toUpperCase(),
      metodo,
      total: valorTotal + frete,
      recebimento: dadosCheckout.recebimento,
    };

    setPedido(novoPedido);
    limparCarrinho();
>>>>>>> origin/main
  }


  if (pedido) {
    return (
      <MainLayout>

        <div className="max-w-lg mx-auto bg-white border border-gray-200 rounded-xl p-8 sm:p-12 shadow-sm text-center">

          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">

            <CheckCircle2
              size={48}
              strokeWidth={1.5}
              className="text-primary"
            />

          </div>

          <h2 className="text-2xl font-bold text-primary">
            Pedido confirmado!
          </h2>

          <p className="text-text-secondary mt-3 text-sm">
            Seu pagamento de teste foi concluído com sucesso.
          </p>

          <div className="bg-background rounded-lg p-5 mt-6 text-left flex flex-col gap-4">

            <div className="flex justify-between gap-2">

              <span className="text-sm text-text-secondary">
                Número do pedido
              </span>

              <span className="font-semibold text-sm">
                #{pedido.id}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-sm text-text-secondary">
                Pagamento
              </span>

              <span className="font-medium text-sm">
                {pedido.metodo === "pix" ? "Pix" : "Cartão"}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-sm text-text-secondary">
                Recebimento
              </span>

              <span className="font-medium text-sm">
                {pedido.recebimento === "entrega"
                  ? "Entrega"
                  : "Retirada"}
              </span>

            </div>

            <div className="border-t border-gray-200 pt-4 flex justify-between">

              <span className="font-medium">
                Total
              </span>

              <span className="font-bold text-primary">
                {formatarPreco(pedido.total)}
              </span>

            </div>

          </div>

          <p className="text-xs text-text-secondary mt-5">
            Pedido demonstrativo. Nenhum pagamento real foi realizado.
          </p>

          <Link
            to="/loja"
            className="block mt-6 bg-gold hover:bg-gold-dark rounded-md py-3 text-sm font-semibold"
          >
            Voltar para a loja
          </Link>

<<<<<<< HEAD
          <Link
            to="/meus-pedidos"
            className="block mt-3 border border-primary text-primary hover:bg-green-50 rounded-md py-3 text-sm font-semibold"
          >
            Ver meus pedidos
          </Link>

=======
>>>>>>> origin/main
        </div>

      </MainLayout>
    );
  }

  /* Impede pagamento sem passar pelo checkout */
  if (itens.length === 0 || !dadosCheckout) {
    return <Navigate to="/checkout" replace />;
  }

  return (
    <MainLayout>

      {/* Cabeçalho */}
      <div className="mb-8">

        <Link
          to="/checkout"
          className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-5"
        >
          <ArrowLeft size={17} />
          Voltar ao carrinho
        </Link>

        <h2 className="text-3xl font-semibold">
          Finalizar pagamento
        </h2>

        <p className="text-text-secondary mt-2">
          Escolha como deseja pagar pelo seu pedido.
        </p>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 flex flex-col gap-6">

          {/* Formas de pagamento */}
          <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

            <h3 className="text-lg font-semibold mb-5">
              Forma de pagamento
            </h3>

            <div className="flex flex-col gap-4">

              {[
                {
                  valor: "pix",
                  titulo: "Pix",
                  descricao: "Pagamento instantâneo.",
                  Icone: QrCode,
                },
                {
                  valor: "cartao",
                  titulo: "Cartão",
                  descricao: "Cartão de crédito ou débito.",
                  Icone: CreditCard,
                },
              ].map((opcao) => (

                <label
                  key={opcao.valor}
                  className={`flex items-center gap-4 border rounded-lg p-5 cursor-pointer transition-colors ${
                    metodo === opcao.valor
                      ? "border-primary bg-green-50"
                      : "border-gray-200 hover:border-primary"
                  }`}
                >

                  <input
                    type="radio"
                    name="pagamento"
                    value={opcao.valor}
                    checked={metodo === opcao.valor}
                    onChange={() => {
                      setMetodo(opcao.valor);
                      setErro("");
                    }}
                    className="accent-primary"
                  />

                  <opcao.Icone
                    size={30}
                    className="text-primary"
                  />

                  <div>

                    <p className="font-semibold">
                      {opcao.titulo}
                    </p>

                    <p className="text-sm text-text-secondary mt-1">
                      {opcao.descricao}
                    </p>

                  </div>

                </label>

              ))}

            </div>

            {/* Informações do pagamento */}
            {metodo && (

              <div className="mt-5 bg-background border border-primary/20 rounded-lg p-4">

                <p className="text-sm text-primary font-medium">
                  {metodo === "pix"
                    ? "Pagamento demonstrativo via Pix"
                    : "Pagamento demonstrativo via cartão"}
                </p>

                <p className="text-xs text-text-secondary mt-2">
                  Esta operação é uma simulação acadêmica.
                  Nenhum valor será cobrado.
                </p>

              </div>

            )}

          </section>

          {/* Informações de recebimento */}
          <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

            <h3 className="text-lg font-semibold mb-5">
              Recebimento do pedido
            </h3>

            <div className="flex items-start gap-4">

              {dadosCheckout.recebimento === "entrega" ? (

                <>

                  <Truck size={28} className="text-primary" />

                  <div>

                    <p className="font-medium">
                      Entrega no endereço
                    </p>

                    <p className="text-sm text-text-secondary mt-2">
                      {dadosCheckout.endereco.rua},{" "}
                      {dadosCheckout.endereco.numero}
                    </p>

                    <p className="text-sm text-text-secondary">
                      {dadosCheckout.endereco.bairro}
                    </p>

                    {dadosCheckout.endereco.complemento && (
                      <p className="text-sm text-text-secondary">
                        {dadosCheckout.endereco.complemento}
                      </p>
                    )}

                  </div>

                </>

              ) : (

                <>

                  <Store size={28} className="text-primary" />

                  <div>

                    <p className="font-medium">
                      Retirada na loja
                    </p>

                    <p className="text-sm text-text-secondary mt-2">
                      Retire seu pedido pessoalmente na floricultura.
                    </p>

                  </div>

                </>

              )}

            </div>

          </section>

        </div>

        {/* Resumo do pagamento */}
        <ResumoPedido frete={frete}>

          {erro && (
            <p role="alert" className="text-sm text-red-600">
              {erro}
            </p>
          )}

          <AuthButton
            type="button"
<<<<<<< HEAD
            disabled={!metodo || enviando}
=======
            disabled={!metodo}
>>>>>>> origin/main
            onClick={confirmarPagamento}
          >

            <span className="flex items-center justify-center gap-2">

              <Lock size={17} />

              Confirmar pagamento

            </span>

          </AuthButton>

          <p className="text-xs text-text-secondary text-center">
            Ambiente de demonstração acadêmica.
          </p>

          <Link
            to="/checkout"
            className="text-center text-sm text-primary hover:underline"
          >
            Voltar ao carrinho
          </Link>

        </ResumoPedido>

      </div>

    </MainLayout>
  );
}

export default Pagamento;
