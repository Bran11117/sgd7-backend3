const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Rutas
const usuarioRoutes = require("./routes/usuarios.routes");
app.use("/usuarios", usuarioRoutes);

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});
