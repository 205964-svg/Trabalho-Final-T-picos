const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const projetoRoutes = require("./routes/projetoRoutes");
const tarefaRoutes = require("./routes/tarefaRoutes");

const app = require("./app");

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.json({ mensagem: "API funcionando!" });
});

app.use("/auth", authRoutes);
app.use("/projetos", projetoRoutes);
app.use("/tarefas", tarefaRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});