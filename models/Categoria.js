const db = require('../config/db');

const Categoria = {
  // Crear categoría
  crear: (nombre, descripcion, callback) => {
    const sql = 'INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)';
    db.query(sql, [nombre, descripcion], callback);
  },

  // Obtener todas
  obtenerTodas: (callback) => {
    const sql = 'SELECT * FROM categorias';
    db.query(sql, callback);
  },

  // Obtener por ID con productos
  obtenerPorId: (id, callback) => {
    const sqlCategoria = 'SELECT * FROM categorias WHERE id = ?';
    db.query(sqlCategoria, [id], (err, categoria) => {
      if (err) return callback(err);
      if (categoria.length === 0) return callback(null, null);

      const sqlProductos = 'SELECT * FROM productos WHERE categoria_id = ?';
      db.query(sqlProductos, [id], (err, productos) => {
        if (err) return callback(err);
        callback(null, { ...categoria[0], productos });
      });
    });
  },

  // Actualizar
  actualizar: (id, nombre, descripcion, callback) => {
    const sql = 'UPDATE categorias SET nombre = ?, descripcion = ?, fecha_act = NOW() WHERE id = ?';
    db.query(sql, [nombre, descripcion, id], callback);
  },

  // Eliminar
  eliminar: (id, callback) => {
    const sql = 'DELETE FROM categorias WHERE id = ?';
    db.query(sql, [id], callback);
  }
};

module.exports = Categoria;