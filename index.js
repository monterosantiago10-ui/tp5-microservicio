const express = require('express');
const app = express();
const PORT = 3000;

const libros = [
  { id: 1, titulo: "Cien años de soledad", stock: 4 },
  { id: 2, titulo: "Rayuela", stock: 0 },
  { id: 3, titulo: "Nuestra parte de noche", stock: 2 }
];
app.get('/api/libros/:id', (req, res) => {
  const idBuscado = parseInt(req.params.id);
  const libro = libros.find((item) => item.id === idBuscado);

  if (libro && libro.stock > 0) {
    return res.status(200).json(libro);
  }

  return res.status(404).json({
    error: 'El libro solicitado no tiene stock disponible'
  });
});

app.listen(PORT, () => {
  console.log(` Microservicio de Catálogo corriendo en http://localhost:${PORT}`);
});