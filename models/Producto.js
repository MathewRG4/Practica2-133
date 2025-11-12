const db = require('../config/db');

const Producto = {
  // Crear producto
  crear: (nombre, precio, stock, categoria_id, callback) => {
    const sql = 'INSERT INTO productos (nombre, precio, stock, categoria_id) VALUES (?, ?, ?, ?)';
    db.query(sql, [nombre, precio, stock, categoria_id], callback);
  },

  // Obtener todos con categoría
  obtenerTodos: (callback) => {
    const sql = `
      SELECT p.id, p.nombre, p.precio, p.stock, p.categoria_id, 
             p.fecha_alta, p.fecha_act, c.nombre AS categoria
      FROM productos p
      INNER JOIN categorias c ON p.categoria_id = c.id
    `;
    db.query(sql, callback);
  },

  // Obtener por ID con categoría
  obtenerPorId: (id, callback) => {
    const sql = `
      SELECT p.id, p.nombre, p.precio, p.stock, p.categoria_id, 
             p.fecha_alta, p.fecha_act, c.nombre AS categoria
      FROM productos p
      INNER JOIN categorias c ON p.categoria_id = c.id
      WHERE p.id = ?
    `;
    db.query(sql, [id], callback);
  },

  // Actualizar
  actualizar: (id, nombre, precio, stock, categoria_id, callback) => {
    const sql = 'UPDATE productos SET nombre = ?, precio = ?, stock = ?, categoria_id = ?, fecha_act = NOW() WHERE id = ?';
    db.query(sql, [nombre, precio, stock, categoria_id, id], callback);
  },

  // Actualizar stock
  actualizarStock: (id, cantidad, callback) => {
    const sql = 'UPDATE productos SET stock = stock + ?, fecha_act = NOW() WHERE id = ?';
    db.query(sql, [cantidad, id], callback);
  },

  // Obtener stock actual
  obtenerStock: (id, callback) => {
    const sql = 'SELECT stock FROM productos WHERE id = ?';
    db.query(sql, [id], callback);
  }
};

module.exports = Producto;