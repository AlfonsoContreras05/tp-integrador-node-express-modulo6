// Importa el módulo nativo fs para escribir información en archivos planos.
const fs = require('fs');
// Importa path para construir la ruta del archivo de log de forma portable.
const path = require('path');

// Define la ubicación absoluta del archivo donde se guardarán las visitas.
const logPath = path.join(__dirname, '..', 'logs', 'log.txt');

// Middleware que se ejecuta en cada solicitud HTTP recibida por Express.
function visitLogger(req, res, next) {
  // Obtiene la fecha y hora actuales.
  const now = new Date();
  // Separa la fecha en un formato legible en español de Chile.
  const date = now.toLocaleDateString('es-CL');
  // Separa la hora incluyendo horas, minutos y segundos.
  const time = now.toLocaleTimeString('es-CL', { hour12: false });
  // Construye la línea mínima solicitada: fecha, hora y ruta accedida.
  const line = `${date} | ${time} | ${req.method} ${req.originalUrl}\n`;

  // Agrega la línea al final del archivo sin borrar los registros anteriores.
  fs.appendFile(logPath, line, 'utf8', (error) => {
    // Si ocurre un error de escritura, se informa en consola sin interrumpir la solicitud del usuario.
    if (error) {
      console.error('No fue posible registrar la visita:', error.message);
    }
  });

  // Continúa con el siguiente middleware o controlador de la cadena.
  next();
}

// Exporta el middleware para poder conectarlo en app.js.
module.exports = visitLogger;
