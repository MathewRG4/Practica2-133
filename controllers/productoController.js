const Producto = require('../models/Producto');

// Ejercicio 6: Crear producto
exports.crear = (req, res) => {
  const { nombre, precio, stock, categoria_id } = req.body;

  if (!nombre || !precio || !stock || !categoria_id) {
    return res.status(400).json({ mensaje: 'Faltan datos obligatorios: nombre, precio, stock y categoria_id' });
  }

  Producto.crear(nombre, precio, stock, categoria_id, (err, result) => {
    if (err) {
      console.error('Error al crear producto:', err);
      return res.status(500).json({ mensaje: 'Error del servidor' });
    }
    res.status(201).json({
      mensaje: 'Producto creado correctamente',
      id: result.insertId,
      nombre,
      precio,
      stock,
      categoria_id
    });
  });
};

// Ejercicio 7: Obtener todos
exports.obtenerTodos = (req, res) => {
  Producto.obtenerTodos((err, results) => {
    if (err) {
      console.error('Error al obtener productos:', err);
      return res.status(500).json({ mensaje: 'Error del servidor' });
    }
    res.json(results);
  });
};

// Ejercicio 8: Obtener por ID
exports.obtenerPorId = (req, res) => {
  const { id } = req.params;

  Producto.obtenerPorId(id, (err, result) => {
    if (err) {
      console.error('Error al obtener producto:', err);
      return res.status(500).json({ mensaje: 'Error del servidor' });
    }
    if (result.length === 0) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }
    res.json(result[0]);
  });
};

// Ejercicio 9: Actualizar
exports.actualizar = (req, res) => {
  const { id } = req.params;
  const { nombre, precio, stock, categoria_id } = req.body;

  if (!nombre || !precio || !stock || !categoria_id) {
    return res.status(400).json({ mensaje: 'Faltan datos obligatorios: nombre, precio, stock y categoria_id' });
  }

  Producto.actualizar(id, nombre, precio, stock, categoria_id, (err, result) => {
    if (err) {
      console.error('Error al actualizar producto:', err);
      return res.status(500).json({ mensaje: 'Error del servidor' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }
    res.json({ mensaje: 'Producto actualizado correctamente', id, nombre, precio, stock, categoria_id });
  });
};

// Ejercicio 10: Actualizar stock
exports.actualizarStock = (req, res) => {
  const { id } = req.params;
  const { cantidad } = req.body;

  if (cantidad === undefined || cantidad === null) {
    return res.status(400).json({ mensaje: 'Falta el campo cantidad' });
  }

  Producto.actualizarStock(id, cantidad, (err, result) => {
    if (err) {
      console.error('Error al actualizar stock:', err);
      return res.status(500).json({ mensaje: 'Error del servidor' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }

    Producto.obtenerStock(id, (err, producto) => {
      if (err) {
        return res.status(500).json({ mensaje: 'Error del servidor' });
      }
      res.json({
        mensaje: 'Stock actualizado correctamente',
        id,
        cantidad_modificada: cantidad,
        stock_nuevo: producto[0].stock
      });
    });
  });
};