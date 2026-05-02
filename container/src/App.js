import React, { Suspense, lazy } from "react";
import "./styles.css";

/**
 * Importação lazy dos micros via Module Federation.
 * O React.lazy carrega os componentes de forma assíncrona (só quando necessário).
 * O caminho "microCardapio/App" corresponde ao que foi exposto no webpack do micro-cardapio.
 */
const MicroCardapio = lazy(() => import("microCardapio/App"));
const MicroPedido = lazy(() => import("microPedido/App"));

// Componente principal do Container
function App() {
  return (
    <div className="app-container">
      {/* Cabeçalho da aplicação */}
      <header className="app-header">
        <h1>🍴 Restaurante App</h1>
        <p>Sistema de pedidos com Micro Frontends</p>
      </header>

      <main className="app-main">
        {/*
          Suspense exibe um fallback enquanto os micros estão sendo carregados.
          Isso evita erros caso o módulo remoto demore para responder.
        */}
        <section className="app-secao cardapio-secao">
          <Suspense fallback={<Loading texto="Carregando cardápio..." />}>
            <MicroCardapio />
          </Suspense>
        </section>

        <section className="app-secao pedido-secao">
          <Suspense fallback={<Loading texto="Carregando pedido..." />}>
            <MicroPedido />
          </Suspense>
        </section>
      </main>
    </div>
  );
}

/**
 * Componente reutilizável de loading exibido enquanto os micros carregam.
 */
function Loading({ texto }) {
  return (
    <div className="loading">
      <span>{texto}</span>
    </div>
  );
}

export default App;
