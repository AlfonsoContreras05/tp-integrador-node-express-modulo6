// Carga las variables de entorno definidas en un archivo .env, si existe.
require('dotenv').config();

// Importa Express, el framework que utilizaremos para crear el servidor web.
const express = require('express');
// Importa path para construir rutas de archivos compatibles con distintos sistemas operativos.
const path = require('path');

// Importa las rutas principales de la aplicación.
const mainRouter = require('./routes/router');
// Importa el middleware que registra las visitas en un archivo plano.
const visitLogger = require('./middlewares/visitLogger');
// Importa el middleware encargado de responder cuando una ruta no existe.
const notFound = require('./middlewares/notFound');
// Importa el middleware centralizado para errores inesperados.
const errorHandler = require('./middlewares/errorHandler');

// Crea la instancia principal de la aplicación Express.
const app = express();
// Obtiene el puerto desde las variables de entorno o utiliza 3000 como valor por defecto.
const PORT = process.env.PORT || 3000;

// Habilita la lectura de cuerpos JSON enviados por clientes.
app.use(express.json());
// Habilita la lectura de formularios tradicionales enviados con URL encoded.
app.use(express.urlencoded({ extended: true }));

// Registra cada solicitud antes de procesar las rutas.
app.use(visitLogger);

// Sirve archivos estáticos desde /public. Se desactiva index automático para que / pase por nuestro router.
app.use(express.static(path.join(__dirname, 'public'), { index: false }));

// Conecta el router principal con la raíz de la aplicación.
app.use('/', mainRouter);

// Responde con 404 si ninguna ruta anterior coincide con la solicitud.
app.use(notFound);
// Centraliza el manejo de errores de la aplicación.
app.use(errorHandler);

// Inicia el servidor HTTP y deja la aplicación escuchando en el puerto configurado.
app.listen(PORT, () => {
  // Muestra un mensaje simple en consola para confirmar que el servidor se inició correctamente.
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});

// Exporta la aplicación para facilitar futuras pruebas automatizadas.
module.exports = app;
