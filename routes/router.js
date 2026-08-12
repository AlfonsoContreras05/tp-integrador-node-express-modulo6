// Importa Express para utilizar su sistema de enrutamiento modular.
const express = require('express');
// Importa los controladores que contienen la lógica de respuesta de cada ruta.
const { showHome, getStatus } = require('../controllers/mainController');

// Crea un router independiente del archivo principal app.js.
const router = express.Router();

// Ruta pública HTML: muestra la página principal del proyecto.
router.get('/', showHome);
// Ruta pública JSON: informa el estado básico del servidor.
router.get('/status', getStatus);

// Exporta el router para conectarlo posteriormente con app.use().
module.exports = router;
