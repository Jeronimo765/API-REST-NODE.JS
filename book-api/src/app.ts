import express from "express";
import cors from "cors";
import usuarioRoutes from "./routes/usuarioRoutes";

const app = express();

app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.send("API de Usuarios en Node.js + TypeScript + MySQL");
});

// Rutas de usuarios
app.use("/api/usuarios", usuarioRoutes);

export default app;
