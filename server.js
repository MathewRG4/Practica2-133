const express = require('express');
const app = express();
const dotenv = require('dotenv');
const categoriasRoutes = require('./routes/categorias');
const productosRoutes = require('./routes/productos');

dotenv.config();
app.use(express.json());

// Rutas
app.use('/categorias', categoriasRoutes);
app.use('/productos', productosRoutes);

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Servidor corriendo en el puerto ${PORT}`);
});