// Middleware centralizado de errores. Express lo reconoce porque recibe cuatro parámetros.
function errorHandler(error, req, res, next) {
  // Registra el detalle técnico en la consola del servidor.
  console.error(error);

  // Evita una advertencia de variable no utilizada y deja explícita la firma estándar del middleware.
  void next;

  // Devuelve una respuesta consistente sin exponer detalles internos al cliente.
  res.status(500).json({
    status: 'error',
    message: 'Ocurrió un error interno en el servidor',
    data: null
  });
}

// Exporta el middleware para conectarlo al final de la cadena de Express.
module.exports = errorHandler;
