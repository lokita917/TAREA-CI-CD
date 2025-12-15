const express = require("express");
const connectDB = require("./db");
const User = require("./models/user");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ mensaje: "App web funcionando" });
});

app.get("/form", (req, res) => {
  res.send(`
    <h2>Registrar Usuario</h2>
    <form method="POST" action="/users">
      <input type="text" name="nombre" placeholder="Nombre" required />
      <br/><br/>
      <input type="text" name="ci" placeholder="Cédula de Identidad" required />
      <br/><br/>
      <button type="submit">Guardar</button>
    </form>
    <br/>
    <a href="/users">Ver usuarios</a>
  `);
});


app.post("/users", async (req, res) => {
  const user = new User({
    nombre: req.body.nombre,
    ci: req.body.ci
  });

  await user.save();
  res.redirect("/users");
});

app.get("/users", async (req, res) => {
  const users = await User.find();

  let html = "<h2>Usuarios Registrados</h2><ul>";
  users.forEach(u => {
    html += `<li>${u.nombre} - ${u.ci}</li>`;
  });
  html += "</ul><br/><a href='/form'>Volver</a>";

  res.send(html);
});

if (process.env.NODE_ENV !== "test") {
  connectDB().then(() => {
    app.listen(3000, () => {
      console.log("Servidor en http://localhost:3000");
    });
  });
}

module.exports = app;
