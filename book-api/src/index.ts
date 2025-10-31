// src/index.ts
import express from "express";
import usuarioRoutes from "./routes/usuarioRoutes";



const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/usuarios", usuarioRoutes);

app.get("/", (req, res) => {
  res.send("API funcionando correctamente 🚀");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
