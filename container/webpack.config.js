const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  mode: "development",

  entry: "./src/index.js",

  output: {
    publicPath: "http://localhost:3000/",
  },

  resolve: {
    extensions: [".js", ".jsx"],
  },

  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "container",            // Nome do container (não expõe nada)
      remotes: {
        // Aponta para os micros rodando em suas respectivas portas
        // O formato é: "nomeLocal@URL/remoteEntry.js"
        microCardapio: "microCardapio@http://localhost:3001/remoteEntry.js",
        microPedido: "microPedido@http://localhost:3002/remoteEntry.js",
      },
      shared: {
        react: { singleton: true, requiredVersion: "^18.2.0" },
        "react-dom": { singleton: true, requiredVersion: "^18.2.0" },
      },
    }),

    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],

  devServer: {
    port: 3000,
    headers: { "Access-Control-Allow-Origin": "*" },
  },
};
