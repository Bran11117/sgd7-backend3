const path = require("path");
const cors = require("cors");
const jsonServer = require("json-server");

const app = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json")); // db.json en la misma carpeta
const middlewares = jsonServer.defaults();

app.use(cors());
app.use(jsonServer.bodyParser);
app.use(middlewares);

// Healthcheck para Render
app.get("/health", (req, res) => res.status(200).send("OK"));

// Ejemplo de login
app.post("/usuarios/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ ok: false, message: "Faltan credenciales" });
  }
  const db = router.db; // lowdb
  const user = db.get("usuarios").find({ correo: email, clave: password }).value();
  if (user) return res.json({ ok: true, nombre: user.nombre, id: user.id });
  return res.status(401).json({ ok: false, message: "Credenciales inválidas" });
});

// Resto de rutas (CRUD auto de json-server)
app.use(router);

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => console.log(`API lista en puerto ${PORT}`));
