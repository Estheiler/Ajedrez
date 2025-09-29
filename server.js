const express = require("express");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public")); // sirve archivos estáticos (HTML, CSS, JS)

// Archivo donde se guardarán los comentarios
const dataPath = path.join(__dirname, "/comentarios.json");

// Inicializar archivo si no existe
if (!fs.existsSync(dataPath)) {
    fs.writeFileSync(dataPath, JSON.stringify([]));
}

// ----------------------------
// 1. Ruta para obtener comentarios
// ----------------------------
app.get("/comentarios", (req, res) => {
    const data = fs.readFileSync(dataPath);
    res.json(JSON.parse(data));
});

// ----------------------------
// 2. Ruta para guardar nuevo comentario
// ----------------------------
app.post("/comentarios", (req, res) => {
    const { nombre, comentario } = req.body;

    if (!nombre || !comentario) {
        return res.status(400).json({ error: "Faltan campos" });
    }

    const data = JSON.parse(fs.readFileSync(dataPath));
    const nuevoComentario = { nombre, comentario, fecha: new Date() };
    data.push(nuevoComentario);

    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

    res.json({ message: "Comentario agregado", comentario: nuevoComentario });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
