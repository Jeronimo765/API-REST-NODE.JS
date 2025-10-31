// src/config/db.ts
import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "localhost",
  user: "root",         // tu usuario de MySQL
  password: "",         // tu contraseña (si tienes)
  database: "api_usuarios", // el nombre real de tu base
  port: 3306,           // puerto de MySQL (por defecto)
});
