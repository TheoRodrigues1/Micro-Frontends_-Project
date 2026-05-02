import React from "react";
import CardapioItem from "./components/CardapioItem";
import "./styles.css";

// Lista estática de pratos do cardápio
const pratos = [
  {
    id: 1,
    nome: "Frango Grelhado",
    descricao: "Filé de frango grelhado com legumes frescos e arroz integral.",
    preco: 32.9,
  },
  {
    id: 2,
    nome: "Macarrão ao Molho Bolonhesa",
    descricao: "Massa artesanal com molho de carne moída e tomate.",
    preco: 28.5,
  },
  {
    id: 3,
    nome: "Salada Caesar",
    descricao: "Alface romana, croutons, parmesão e molho Caesar caseiro.",
    preco: 22.0,
  },
  {
    id: 4,
    nome: "Pizza Margherita",
    descricao: "Molho de tomate, mussarela fresca e manjericão.",
    preco: 45.0,
  },
  {
    id: 5,
    nome: "Suco Natural de Laranja",
    descricao: "Suco feito na hora com laranjas selecionadas.",
    preco: 10.0,
  },
];

// Componente principal do Micro Cardápio
function App() {
  /**
   * Função chamada ao clicar em "Adicionar ao pedido".
   * Dispara um evento global (CustomEvent) com os dados do prato,
   * permitindo que outros micros (como o micro-pedido) reajam a essa ação.
   */
  const handleAdicionarAoPedido = (prato) => {
    const evento = new CustomEvent("adicionarAoPedido", {
      detail: prato, // Passa os dados do prato como detalhe do evento
    });
    window.dispatchEvent(evento);
  };

  return (
    <div className="cardapio-container">
      <h2 className="cardapio-titulo">🍽️ Cardápio</h2>
      <div className="cardapio-lista">
        {pratos.map((prato) => (
          // Renderiza um item de cardápio para cada prato
          <CardapioItem
            key={prato.id}
            prato={prato}
            onAdicionar={handleAdicionarAoPedido}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
