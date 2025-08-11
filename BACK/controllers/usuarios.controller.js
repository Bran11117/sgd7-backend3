const fs = require("fs");
const path = require("path");

const rutaDB = path.join(__dirname, "../db.json");

// Registrar usuario
function registrarUsuario(req, res) {
  const nuevo = req.body;

  // Leer base de datos
  let datos = fs.existsSync(rutaDB)
    ? JSON.parse(fs.readFileSync(rutaDB))
    : { usuarios: [] };

  if (!datos.usuarios) datos.usuarios = [];

  // Validar si ya existe
  if (datos.usuarios.find(u => u.correo === nuevo.correo)) {
    return res.status(400).json({ mensaje: "Correo ya registrado" });
  }

  datos.usuarios.push(nuevo);
  fs.writeFileSync(rutaDB, JSON.stringify(datos, null, 2));

  res.status(201).json({ mensaje: "Usuario creado correctamente" });
}

// Login usuario
function loginUsuario(req, res) {
  const { correo, clave } = req.body;

  const datos = fs.existsSync(rutaDB)
    ? JSON.parse(fs.readFileSync(rutaDB))
    : { usuarios: [] };

  const usuario = datos.usuarios.find(
    u => u.correo === correo && u.clave === clave
  );

  if (!usuario) {
    return res.status(401).json({ mensaje: "Credenciales incorrectas" });
  }

  res.status(200).json({ mensaje: "Acceso correcto", usuario });
}

module.exports = { registrarUsuario, loginUsuario };
