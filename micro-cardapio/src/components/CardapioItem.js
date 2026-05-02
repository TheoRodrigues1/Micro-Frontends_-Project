import React from "react";

/**
 * Componente reutilizável que representa um item do cardápio.
 *
 * Props:
 *  - prato: objeto com { id, nome, descricao, preco }
 *  - onAdicionar: função chamada ao clicar em "Adicionar ao pedido"
 */
function CardapioItem({ prato, onAdicionar }) {
  return (
    <div className="cardapio-item">
      <div className="cardapio-item-info">
        <h3 className="cardapio-item-nome">{prato.nome}</h3>
        <p className="cardapio-item-descricao">{prato.descricao}</p>
        <span className="cardapio-item-preco">
          R$ {prato.preco.toFixed(2)}
        </span>
      </div>
      {/* Ao clicar, chama a função pai passando o prato completo */}
      <button
        className="cardapio-item-btn"
        onClick={() => onAdicionar(prato)}
      >
        + Adicionar ao pedido
      </button>
    </div>
  );
}

export default CardapioItem;
