// Bootstrap separado para garantir que os módulos compartilhados sejam resolvidos antes da inicialização
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
