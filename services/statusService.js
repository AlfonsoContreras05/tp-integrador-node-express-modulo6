// Construye la información que será mostrada por el endpoint /status.
function buildStatus() {
  return {
    // Nombre lógico de la aplicación.
    application: 'TP Integrador JS - Módulo 6',
    // Indica que el servicio se encuentra operativo.
    online: true,
    // Registra la fecha y hora actual en formato ISO.
    timestamp: new Date().toISOString(),
    // Expone la versión de Node.js utilizada para ejecutar el proyecto.
    nodeVersion: process.version
  };
}

// Exporta el servicio para mantener la lógica separada del controlador.
module.exports = { buildStatus };
