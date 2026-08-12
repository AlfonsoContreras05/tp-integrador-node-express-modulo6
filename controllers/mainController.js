// Importa path para ubicar de forma segura el archivo HTML de la página principal.
const path = require('path');
// Importa un servicio pequeño para construir el objeto de estado del servidor.
const { buildStatus } = require('../services/statusService');

// Controlador de la ruta GET /.
function showHome(req, res, next) {
  try {
    // Envía al navegador el archivo HTML ubicado dentro de la carpeta public.
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
  } catch (error) {
    // Delega cualquier error al middleware centralizado de Express.
    next(error);
  }
}

// Controlador de la ruta GET /status.
function getStatus(req, res) {
  // Responde en JSON con una estructura consistente y datos básicos de la aplicación.
  res.status(200).json({
    status: 'success',
    message: 'Servidor funcionando correctamente',
    data: buildStatus()
  });
}

// Exporta los controladores para utilizarlos desde el router.
module.exports = { showHome, getStatus };
