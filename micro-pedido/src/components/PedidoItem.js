import React from "react";

/**
 * Componente reutilizável que representa um item dentro do pedido.
 *
 * Props:
 *  - item: objeto com { id, nome, preco, quantidade }
 *  - onRemover: função chamada ao clicar em "Remover"
 */
function PedidoItem({ item, onRemover }) {
  return (
    <div className="pedido-item">
      <div className="pedido-item-info">
        <span className="pedido-item-nome">{item.nome}</span>
        <span className="pedido-item-qtd">x{item.quantidade}</span>
      </div>
      <div className="pedido-item-acoes">
        <span className="pedido-item-preco">
          R$ {(item.preco * item.quantidade).toFixed(2)}
        </span>
        {/* Ao clicar, remove este item do pedido */}
        <button
          className="pedido-item-btn-remover"
          onClick={() => onRemover(item.id)}
        >
          Remover
        </button>
      </div>
    </div>
  );
}

export default PedidoItem;
