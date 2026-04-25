const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('¡Hola Mundo! Este es el inicio de mi ciclo DevOps.');
});

app.listen(port, () => {
  console.log(`Aplicación ejecutándose en http://localhost:${port}`);
});