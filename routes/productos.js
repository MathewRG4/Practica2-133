const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');

router.post('/', productoController.crear);
router.get('/', productoController.obtenerTodos);
router.get('/:id', productoController.obtenerPorId);
router.put('/:id', productoController.actualizar);
router.patch('/:id/stock', productoController.actualizarStock);

module.exports = router;