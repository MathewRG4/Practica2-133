const Categoria = require('../models/Categoria');

// Ejercicio 1: Crear categoría
exports.crear = (req, res) => {
  const { nombre, descripcion } = req.body;

  if (!nombre || !descripcion) {
    return res.status(400).json({ mensaje: 'Faltan datos: nombre y descripcion' });
  }

  Categoria.crear(nombre, descripcion, (err, result) => {
    if (err) {
      console.error('Error al insertar categoría:', err);
      return res.status(500).json({ mensaje: 'Error del servidor' });
    }
    res.status(201).json({
      mensaje: 'Categoría creada correctamente',
      id: result.insertId,
      nombre,
      descripcion
    });
  });
};

// Ejercicio 2: Obtener todas
exports.obtenerTodas = (req, res) => {
  Categoria.obtenerTodas((err, results) => {
    if (err) {
      console.error('Error al obtener categorías:', err);
      return res.status(500).json({ mensaje: 'Error del servidor' });
    }
    res.json(results);
  });
};

// Ejercicio 3: Obtener por ID
exports.obtenerPorId = (req, res) => {
  const { id } = req.params;

  Categoria.obtenerPorId(id, (err, categoria) => {
    if (err) {
      console.error('Error al obtener categoría:', err);
      return res.status(500).json({ mensaje: 'Error del servidor' });
    }
    if (!categoria) {
      return res.status(404).json({ mensaje: 'Categoría no encontrada' });
    }
    res.json(categoria);
  });
};

// Ejercicio 4: Actualizar
exports.actualizar = (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion } = req.body;

  if (!nombre || !descripcion) {
    return res.status(400).json({ mensaje: 'Faltan datos: nombre y descripcion' });
  }

  Categoria.actualizar(id, nombre, descripcion, (err, result) => {
    if (err) {
      console.error('Error al actualizar categoría:', err);
      return res.status(500).json({ mensaje: 'Error del servidor' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Categoría no encontrada' });
    }
    res.json({ mensaje: 'Categoría actualizada correctamente', id, nombre, descripcion });
  });
};

// Ejercicio 5: Eliminar
exports.eliminar = (req, res) => {
  const { id } = req.params;

  Categoria.eliminar(id, (err, result) => {
    if (err) {
      console.error('Error al eliminar categoría:', err);
      return res.status(500).json({ mensaje: 'Error del servidor' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Categoría no encontrada' });
    }
    res.json({ mensaje: 'Categoría eliminada correctamente (y sus productos asociados)', id });
  });
};