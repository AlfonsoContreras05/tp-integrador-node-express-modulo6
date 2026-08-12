# Reflexión técnica — Módulo 6

La primera etapa del proyecto se enfocó en construir una base backend simple, ejecutable y preparada para crecer. Se utilizó **Node.js** como entorno de ejecución y **Express** como framework para simplificar el enrutamiento, el uso de middlewares y el servicio de contenido web.

## Decisiones principales

- Se eligió `app.js` porque representa la aplicación principal y permite que, en una etapa posterior, el arranque del servidor pueda separarse de la configuración de Express si el proyecto crece.
- Se separaron `routes`, `controllers`, `middlewares` y `services` para evitar concentrar toda la lógica en un solo archivo.
- Se utilizó `express.static()` para exponer recursos públicos como CSS.
- Se implementó persistencia básica mediante `fs.appendFile()` para registrar accesos sin necesidad de una base de datos.
- Se utiliza `dotenv` para que el puerto pueda configurarse sin modificar el código fuente.
- Se agregó manejo de rutas inexistentes y errores para mantener respuestas previsibles.

## Proyección

La estructura actual permite incorporar en los módulos siguientes una base de datos, modelos ORM, autenticación JWT y una API RESTful sin tener que reorganizar completamente el proyecto.
