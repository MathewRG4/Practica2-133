const express = require('express');
const router = express.Router();
const categoriaController = require('../controllers/categoriaController');

router.post('/', categoriaController.crear);
router.get('/', categoriaController.obtenerTodas);
router.get('/:id', categoriaController.obtenerPorId);
router.put('/:id', categoriaController.actualizar);
router.delete('/:id', categoriaController.eliminar);

module.exports = router;