// src/controllers/usuarioController.ts
import { Request, Response } from "express";
import { pool } from "../config/db"; // conexión MySQL

// 🔹 Obtener todos los usuarios
export const getUsuarios = async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query("SELECT * FROM usuarios");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener los usuarios", error });
  }
};

// 🔹 Obtener usuario por ID
export const getUsuarioById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const [rows]: any = await pool.query("SELECT * FROM usuarios WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener el usuario", error });
  }
};

// 🔹 Agregar usuario
export const addUsuario = async (req: Request, res: Response) => {
  try {
    const { nombre, correo } = req.body;
    if (!nombre || !correo) {
      return res.status(400).json({ mensaje: "Nombre y correo son requeridos" });
    }

    await pool.query("INSERT INTO usuarios (nombre, correo) VALUES (?, ?)", [nombre, correo]);
    res.status(201).json({ mensaje: "Usuario agregado correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al agregar usuario", error });
  }
};

// 🔹 Eliminar usuario
export const deleteUsuario = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    await pool.query("DELETE FROM usuarios WHERE id = ?", [id]);
    res.json({ mensaje: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar usuario", error });
  }
};
