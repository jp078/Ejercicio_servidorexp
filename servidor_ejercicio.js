import express from 'express';


const app = express();
const puerto = 1984;

app.use(express.json());
// --- RUTA PARA SERVIR ARCHIVOS ESTÁTICOS ---

app.get('/api/mascotas', (req, res) => {
const mascotas = [
    { id: 1, nombre: "Pikachu", color: "amarillo" },
    { id: 2, nombre: "Mew", color: "rosa" },
    { id: 3, nombre: "Rayquaza", color: "verde" },
    { id: 4, nombre: "Bulbasaur", color: "verde" }
];
res.json(mascotas);
});

app.get('/api/mascotas/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const mascota = mascotas.find(m => m.id === id);

    if (!mascota) {
        return res.status(404).json({ error: "Mascota no encontrada" });
    }

    res.json(mascota);
});

app.get('/api/mascotas/color/:color', (req, res) => {
    const color = req.params.color.toLowerCase();

    const resultado = mascotas.filter(m => m.color === color);

    res.json(resultado);
});

app.get('/api/mascotas/nombre/:nombre', (req, res) => {
    const nombre = req.params.nombre.toLowerCase();

    const mascota = mascotas.find(m => m.nombre.toLowerCase() === nombre);

    if (!mascota) {
        return res.status(404).json({ error: "Mascota no encontrada" });
    }

    res.json(mascota);
});

app.use((req, res) => {
    res.status(404).json({ error: '¿Página? ¿Qué es eso? No la conozco :(' });
});

app.listen(puerto, () => {
    console.log(`listo http://localhost:${puerto}`);
});