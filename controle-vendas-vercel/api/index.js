const express = require("express");
const app = express();
app.use(express.json());

app.get("/api", (req, res) => {
  res.json({ message: "🚀 API do Controle de Vendas funcionando!" });
});

app.post("/api/login", (req, res) => {
  const { usuario, senha } = req.body;
  if (usuario === "admin" && senha === "1234") {
    return res.json({ success: true, role: "admin" });
  }
  res.json({ success: false, message: "Credenciais inválidas" });
});

module.exports = app;