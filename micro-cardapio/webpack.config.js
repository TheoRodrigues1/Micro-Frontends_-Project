const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  mode: "development",

  // Ponto de entrada da aplicação
  entry: "./src/index.js",

  output: {
    // Caminho público usado pelo Module Federation para carregar os chunks remotamente
    publicPath: "http://localhost:3001/",
  },

  resolve: {
    extensions: [".js", ".jsx"],
  },

  module: {
    rules: [
      {
        // Transpila arquivos JS/JSX com Babel
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
      {
        // Processa arquivos CSS
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },

  plugins: [
    // Configura o Module Federation para expor o componente App deste micro
    new ModuleFederationPlugin({
      name: "microCardapio",           // Nome único deste micro frontend
      filename: "remoteEntry.js",      // Arquivo de entrada remota gerado pelo webpack
      exposes: {
        "./App": "./src/App",          // Expõe o componente App para o container importar
      },
      shared: {
        // Compartilha react e react-dom para evitar duplicatas entre os micros
        react: { singleton: true, requiredVersion: "^18.2.0" },
        "react-dom": { singleton: true, requiredVersion: "^18.2.0" },
      },
    }),

    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],

  devServer: {
    port: 3001,
    // Permite que o container acesse este micro via CORS
    headers: { "Access-Control-Allow-Origin": "*" },
  },
};
