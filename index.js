// importações de bibliotecas e configurações básicas
const http = require("http");
const morgan = require("morgan");
const express = require("express");
const app = express();
require('dotenv').config();

// configurações iniciais
app.use(morgan("dev"));
app.set("views", "./views"); //adicionado
app.set("view engine","ejs");
app.use(express.static("./public"));

const porta = Number(process.env.PORTA);

// rotas da aplicação
//(req, res) = Callback
app.get("/", (req, res) => {
  //res.send("Rota raiz");
  res.render("index", { mensagem: "Início", title: "Início" });
});

// "/cadastro" é uma rota
app.get("/cadastro", (req, res) => {
  res.render("index", { mensagem: "Rota cadastro", title: "Cadastro"})
});

app.get("/contato", (req, res) => {
  res.render("index", { mensagem: "Rota contato", title: "Contato"});
});

app.get("/sobre", (req, res) => {
  res.render("index", { mensagem: "Rota sobre", title: "Sobre"});
});

app.use((req, res) => {
  //res.status(404).send("Página não encontrada!");
  res.status(404).render("erro404", {title: "Erro 404"});
});

// Coloca o servidor no ar
app.listen(porta, () =>{
    console.log("Servidor rodando");
    console.log("Endereço: http://localhost:" + porta);
});