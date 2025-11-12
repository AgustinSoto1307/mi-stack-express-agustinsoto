const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;


// Servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));


// Ruta de prueba
app.get('/api', (req, res) => {
 res.json({ mensaje: '¡Hola desde Express en Docker!' });
});


app.listen(PORT, () => {
 console.log(`Servidor corriendo en http://localhost:${PORT}`);
});