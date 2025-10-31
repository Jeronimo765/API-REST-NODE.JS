// src/routes/usuarioRoutes.ts
import { Router } from "express";
import { getUsuarios, getUsuarioById, addUsuario, deleteUsuario } from "../controllers/usuarioController";

const router = Router();

router.get("/", getUsuarios);
router.get("/:id", getUsuarioById);
router.post("/", addUsuario);
router.delete("/:id", deleteUsuario);

export default router;
