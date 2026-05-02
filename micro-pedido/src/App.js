import React, { useState, useEffect } from "react";
import PedidoItem from "./components/PedidoItem";
import "./styles.css";

// Componente principal do Micro Pedido
function App() {
  // Estado que armazena os itens adicionados ao pedido
  const [itensPedido, setItensPedido] = useState([]);

  useEffect(() => {
    /**
     * Ouve o evento global "adicionarAoPedido" disparado pelo Micro Cardápio.
     * Quando recebido, adiciona o prato ao estado do pedido.
     * Se o prato já existe, apenas incrementa a quantidade.
     */
    const handleAdicionarItem = (evento) => {
      const novoPrato = evento.detail;

      setItensPedido((itensAtuais) => {
        // Verifica se o prato já foi adicionado ao pedido
        const itemExistente = itensAtuais.find((item) => item.id === novoPrato.id);

        if (itemExistente) {
          // Incrementa a quantidade do item já existente
          return itensAtuais.map((item) =>
            item.id === novoPrato.id
              ? { ...item, quantidade: item.quantidade + 1 }
              : item
          );
        }

        // Adiciona o novo prato com quantidade inicial 1
        return [...itensAtuais, { ...novoPrato, quantidade: 1 }];
      });
    };

    // Registra o listener no objeto window para comunicação entre micros
    window.addEventListener("adicionarAoPedido", handleAdicionarItem);

    // Remove o listener ao desmontar o componente (boa prática para evitar memory leaks)
    return () => {
      window.removeEventListener("adicionarAoPedido", handleAdicionarItem);
    };
  }, []);

  /**
   * Remove um item do pedido pelo id.
   */
  const handleRemoverItem = (id) => {
    setItensPedido((itensAtuais) =>
      itensAtuais.filter((item) => item.id !== id)
    );
  };

  // Calcula o total do pedido
  const total = itensPedido.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  return (
    <div className="pedido-container">
      <h2 className="pedido-titulo">🛒 Meu Pedido</h2>

      {itensPedido.length === 0 ? (
        // Mensagem exibida quando nenhum item foi adicionado
        <p className="pedido-vazio">Nenhum item adicionado ainda.</p>
      ) : (
        <>
          <div className="pedido-lista">
            {itensPedido.map((item) => (
              <PedidoItem
                key={item.id}
                item={item}
                onRemover={handleRemoverItem}
              />
            ))}
          </div>

          {/* Exibe o total do pedido */}
          <div className="pedido-total">
            <span>Total:</span>
            <strong>R$ {total.toFixed(2)}</strong>
          </div>

          <button className="pedido-btn-confirmar">
            ✅ Confirmar Pedido
          </button>
        </>
      )}
    </div>
  );
}

export default App;
