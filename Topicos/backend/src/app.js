const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const projetoRoutes = require("./routes/projetoRoutes");
const tarefaRoutes = require("./routes/tarefaRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensagem: "API funcionando!"
  });
});

app.use("/auth", authRoutes);
app.use("/projetos", projetoRoutes);
app.use("/tarefas", tarefaRoutes);

module.exports = app;