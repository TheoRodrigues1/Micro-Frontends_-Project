# 🍴 Restaurante App — Micro Frontends

Aplicação de pedidos de restaurante construída com **React** e **Webpack Module Federation**, dividida em três micro frontends independentes.

---

## 📁 Estrutura do Monorepo

```
Micro-Frontends_-Project/
├── container/        → Aplicação principal (porta 3000)
├── micro-cardapio/   → Lista de pratos disponíveis (porta 3001)
└── micro-pedido/     → Itens adicionados ao pedido (porta 3002)
```

---

## 🚀 Como rodar cada micro

> **Pré-requisitos:** Node.js 18+ e npm instalados.

### 1. Micro Cardápio (porta 3001)

```bash
cd micro-cardapio
npm install
npm start
```

Acesse: [http://localhost:3001](http://localhost:3001)

---

### 2. Micro Pedido (porta 3002)

```bash
cd micro-pedido
npm install
npm start
```

Acesse: [http://localhost:3002](http://localhost:3002)

---

### 3. Container App (porta 3000)

> ⚠️ Os micros **devem estar rodando** antes de iniciar o container.

```bash
cd container
npm install
npm start
```

Acesse: [http://localhost:3000](http://localhost:3000)

---

## 🔗 Como funciona a comunicação entre os micros

A comunicação entre `micro-cardapio` e `micro-pedido` é feita através de **eventos globais do navegador** (`CustomEvent` + `window`), sem dependência direta entre os dois micros.

### Fluxo de comunicação

```
Usuário clica em "Adicionar ao pedido"
        ↓
micro-cardapio dispara um CustomEvent no window:

  window.dispatchEvent(new CustomEvent("adicionarAoPedido", {
    detail: { id, nome, descricao, preco }
  }));

        ↓
micro-pedido está ouvindo esse evento:

  window.addEventListener("adicionarAoPedido", (evento) => {
    // adiciona evento.detail ao estado do pedido
  });

        ↓
micro-pedido atualiza sua lista de itens automaticamente
```

### Por que usar eventos globais?

- Os dois micros rodam em **processos webpack separados** e não compartilham estado diretamente.
- O `window` é o único contexto compartilhado entre todos os micros quando carregados no mesmo browser.
- É uma abordagem simples, sem necessidade de Redux ou Context API entre aplicações distintas.

---

## ⚙️ Como funciona o Module Federation

O **Webpack Module Federation** permite que uma aplicação carregue componentes de outra em tempo de execução (sem precisar empacotar tudo junto).

### micro-cardapio expõe:
```js
// webpack.config.js
exposes: {
  "./App": "./src/App"
}
```

### micro-pedido expõe:
```js
exposes: {
  "./App": "./src/App"
}
```

### container consome:
```js
// webpack.config.js
remotes: {
  microCardapio: "microCardapio@http://localhost:3001/remoteEntry.js",
  microPedido:   "microPedido@http://localhost:3002/remoteEntry.js",
}

// App.js
const MicroCardapio = lazy(() => import("microCardapio/App"));
const MicroPedido   = lazy(() => import("microPedido/App"));
```

O arquivo `remoteEntry.js` gerado pelo webpack de cada micro é o ponto de entrada que o container usa para carregar os componentes remotamente.

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Versão | Uso |
|---|---|---|
| React | 18 | UI dos micros e container |
| Webpack | 5 | Bundler + Module Federation |
| Babel | 7 | Transpilação JSX/ES6+ |
| JavaScript | ES6+ | Linguagem principal (sem TypeScript) |

---

## 📸 Preview

```
┌─────────────────────────────────────────────────┐
│              🍴 Restaurante App                  │
├──────────────────────────┬──────────────────────┤
│    🍽️ Cardápio           │   🛒 Meu Pedido       │
│                          │                      │
│  Frango Grelhado  [+]    │  Frango x1   R$32,90 │
│  Pizza Margherita [+]    │  Pizza   x2  R$90,00 │
│  Salada Caesar    [+]    │                      │
│  ...                     │  Total: R$122,90     │
│                          │  [✅ Confirmar]       │
└──────────────────────────┴──────────────────────┘
```
