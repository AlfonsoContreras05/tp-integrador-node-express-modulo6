// Middleware que responde cuando ninguna ruta definida coincide con la solicitud.
function notFound(req, res) {
  // Devuelve un 404 con JSON claro para facilitar el diagnóstico del cliente.
  res.status(404).json({
    status: 'error',
    message: 'Ruta no encontrada',
    data: null
  });
}

// Exporta el middleware para utilizarlo en app.js.
module.exports = notFound;
