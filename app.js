const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('"¡Hola Mundo automatizado desde GitHub Actions!"');
});

app.listen(port, () => {
  console.log(`Aplicación ejecutándose en http://localhost:${port}`);
});