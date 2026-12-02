
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  Truck,
  Store,
  ArrowLeft,
  ArrowRight,
  ImageOff,
} from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import ResumoPedido from "../components/loja/ResumoPedido";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";

import { useCarrinho } from "../contexts/CarrinhoContext";

function Checkout() {
  const navigate = useNavigate();

  const {
    itens,
    removerItem,
    alterarQuantidade,
  } = useCarrinho();

  const [recebimento, setRecebimento] = useState("retirada");

  const [endereco, setEndereco] = useState({
    rua: "",
    numero: "",
    bairro: "",
    complemento: "",
  });

  const frete = recebimento === "entrega" ? 10 : 0;

  const enderecoValido =
    endereco.rua.trim().length > 0 &&
    endereco.numero.trim().length > 0 &&
    endereco.bairro.trim().length > 0;

  const podeContinuar =
    itens.length > 0 &&
    (recebimento === "retirada" || enderecoValido);

  function formatarPreco(valor) {
    return Number(valor).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function handleEndereco(event) {
    const { name, value } = event.target;

    setEndereco((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function continuarPagamento() {
    if (!podeContinuar) return;

    navigate("/pagamento", {
      state: {
        recebimento,
        endereco: recebimento === "entrega" ? endereco : null,
        frete,
      },
    });
  }

  return (
    <MainLayout>

      {/* Título */}
      <div className="mb-8">

        <Link
          to="/loja"
          className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-5"
        >
          <ArrowLeft size={17} />
          Continuar comprando
        </Link>

        <h2 className="text-3xl font-semibold">
          Meu carrinho
        </h2>

        <p className="text-text-secondary mt-2">
          Revise seus produtos antes de finalizar o pedido.
        </p>

      </div>

      {itens.length === 0 ? (

        /* Carrinho vazio */
        <div className="bg-white border border-gray-200 rounded-xl py-20 px-6 flex flex-col items-center text-center">

          <ShoppingCart
            size={64}
            strokeWidth={1.3}
            className="text-primary/40 mb-5"
          />

          <h3 className="text-xl font-semibold">
            Seu carrinho está vazio
          </h3>

          <p className="text-sm text-text-secondary mt-2">
            Explore nossa loja e encontre seus produtos favoritos.
          </p>

          <Link
            to="/loja"
            className="mt-6 bg-gold hover:bg-gold-dark rounded-md px-6 py-3 font-medium text-sm"
          >
            Explorar produtos
          </Link>

        </div>

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Lista de produtos */}
            <section className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 shadow-sm">

              <h3 className="text-lg font-semibold mb-5">
                Produtos selecionados
              </h3>

              <div className="divide-y divide-gray-200">

                {itens.map((item) => (

                  <div
                    key={item.id}
                    className="flex flex-wrap sm:flex-nowrap items-center gap-4 py-5"
                  >

                    {/* Imagem */}
                    <div className="w-20 h-20 rounded-lg bg-green-50 overflow-hidden shrink-0 flex items-center justify-center">

                      {item.imagem ? (
                        <img
                          src={item.imagem}
                          alt={item.nome}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageOff
                          size={28}
                          className="text-primary/40"
                        />
                      )}

                    </div>

                    {/* Informações */}
                    <div className="flex-1 min-w-32">

                      <h4 className="font-semibold">
                        {item.nome}
                      </h4>

                      <p className="text-xs text-text-secondary mt-1">
                        {item.categoria}
                      </p>

                      <p className="text-sm text-primary font-medium mt-2">
                        {formatarPreco(item.preco)}
                      </p>

                    </div>

                    {/* Quantidade */}
                    <div className="flex items-center border border-gray-300 rounded-md">

                      <button
                        type="button"
                        disabled={item.quantidade <= 1}
                        onClick={() =>
                          alterarQuantidade(
                            item.id,
                            item.quantidade - 1
                          )
                        }
                        aria-label={`Diminuir quantidade de ${item.nome}`}
                        className="p-2 text-primary disabled:text-gray-300"
                      >
                        <Minus size={17} />
                      </button>

                      <span className="px-3 text-sm font-medium">
                        {item.quantidade}
                      </span>

                      <button
                        type="button"
                        disabled={item.quantidade >= item.estoque}
                        onClick={() =>
                          alterarQuantidade(
                            item.id,
                            item.quantidade + 1
                          )
                        }
                        aria-label={`Aumentar quantidade de ${item.nome}`}
                        className="p-2 text-primary disabled:text-gray-300"
                      >
                        <Plus size={17} />
                      </button>

                    </div>

                    {/* Subtotal */}
                    <span className="font-semibold text-primary whitespace-nowrap">
                      {formatarPreco(
                        item.preco * item.quantidade
                      )}
                    </span>

                    {/* Remover */}
                    <button
                      type="button"
                      onClick={() => removerItem(item.id)}
                      aria-label={`Remover ${item.nome}`}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                    >
                      <Trash2 size={19} />
                    </button>

                  </div>

                ))}

              </div>

            </section>

            {/* Forma de recebimento */}
            <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

              <h3 className="text-lg font-semibold mb-5">
                Como deseja receber seu pedido?
              </h3>

              <div className="flex flex-col gap-3">

                {[
                  {
                    valor: "retirada",
                    titulo: "Retirada na loja",
                    descricao: "Retire pessoalmente na floricultura.",
                    preco: "Grátis",
                    Icone: Store,
                  },
                  {
                    valor: "entrega",
                    titulo: "Entrega no endereço",
                    descricao: "Receba seus produtos em casa.",
                    preco: "R$ 10,00",
                    Icone: Truck,
                  },
                ].map((opcao) => (

                  <label
                    key={opcao.valor}
                    className={`flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                      recebimento === opcao.valor
                        ? "border-primary bg-green-50"
                        : "border-gray-200 hover:border-primary"
                    }`}
                  >

                    <input
                      type="radio"
                      name="recebimento"
                      value={opcao.valor}
                      checked={recebimento === opcao.valor}
                      onChange={() =>
                        setRecebimento(opcao.valor)
                      }
                      className="accent-primary"
                    />

                    <opcao.Icone
                      size={25}
                      className="text-primary"
                    />

                    <div className="flex-1">

                      <p className="font-medium text-sm">
                        {opcao.titulo}
                      </p>

                      <p className="text-xs text-text-secondary mt-1">
                        {opcao.descricao}
                      </p>

                    </div>

                    <span className="text-sm font-medium text-primary">
                      {opcao.preco}
                    </span>

                  </label>

                ))}

              </div>

              {/* Endereço de entrega */}
              {recebimento === "entrega" && (

                <div className="mt-6 flex flex-col gap-4">

                  <h4 className="font-semibold">
                    Endereço de entrega
                  </h4>

                  <AuthInput
                    label="Rua ou avenida"
                    name="rua"
                    value={endereco.rua}
                    onChange={handleEndereco}
                    placeholder="Digite o nome da rua"
                    required
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <AuthInput
                      label="Número"
                      name="numero"
                      value={endereco.numero}
                      onChange={handleEndereco}
                      placeholder="Ex.: 123"
                      required
                    />

                    <AuthInput
                      label="Bairro"
                      name="bairro"
                      value={endereco.bairro}
                      onChange={handleEndereco}
                      placeholder="Digite seu bairro"
                      required
                    />

                  </div>

                  <AuthInput
                    label="Complemento"
                    name="complemento"
                    value={endereco.complemento}
                    onChange={handleEndereco}
                    placeholder="Apartamento, bloco, referência..."
                  />

                </div>

              )}

            </section>

          </div>

          {/* Resumo */}
          <ResumoPedido frete={frete}>

            <AuthButton
              type="button"
              disabled={!podeContinuar}
              onClick={continuarPagamento}
            >
              <span className="flex items-center justify-center gap-2">
                Continuar para pagamento
                <ArrowRight size={17} />
              </span>
            </AuthButton>

            <Link
              to="/loja"
              className="text-center text-sm text-primary hover:underline"
            >
              Continuar comprando
            </Link>

          </ResumoPedido>

        </div>

      )}

    </MainLayout>
  );
}

export default Checkout;
