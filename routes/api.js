const express = require('express');
const router = express.Router();

// Importamos el controlador
const artistaController = require('../controllers/artistaController');

// 1. Vistas HTML
router.get('/soundwave', artistaController.renderPlaylist);
router.get('/soundwave/artistas/agregar', artistaController.renderAgregar);
router.get('/soundwave/artistas/:id/editar', artistaController.renderEditar);
router.get('/soundwave/artistas/:id/canciones/agregar', artistaController.renderAgregarCancion);
//router.get('/soundwave/artistas/:id', artistaController.renderDetalle);

// 2. Acciones desde Formularios HTML (Redireccionan al finalizar)
router.post('/soundwave/artistas/agregar', artistaController.crear);
router.post('/soundwave/artistas/:id/actualizar', artistaController.actualizar);
router.get('/soundwave/artistas/:id/eliminar', artistaController.eliminar);
router.get('/soundwave/artistas/:id/canciones', artistaController.renderCanciones);

// 3. API JSON
router.get('/soundwave/artistas', artistaController.listar);
router.post('/soundwave/artistas/:id/canciones', artistaController.agregarCancion);



module.exports = router;