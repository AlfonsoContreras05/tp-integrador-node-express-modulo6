# Defensa oral rápida — Módulo 6

## ¿Qué es Node.js?
Node.js es un entorno de ejecución que permite ejecutar JavaScript fuera del navegador. En este proyecto se utiliza para levantar el servidor y trabajar con módulos del sistema como `fs`.

## ¿Qué aporta Express?
Express simplifica el servidor HTTP de Node.js. Permite definir rutas, utilizar middlewares, responder con HTML o JSON y organizar la aplicación de manera modular.

## ¿Qué es un middleware?
Es una función que participa en el recorrido de una solicitud antes de llegar a la respuesta final. Recibe `req`, `res` y normalmente `next`. En este proyecto `visitLogger` registra cada acceso y luego llama a `next()` para continuar.

## ¿Por qué separar rutas, controladores y servicios?
Porque cada capa tiene una responsabilidad distinta. Las rutas definen los endpoints, los controladores manejan la solicitud y respuesta, y los servicios contienen lógica reutilizable. Esto evita concentrar todo en `app.js` y facilita escalar el proyecto.

## ¿Qué hace `express.static()`?
Permite que Express entregue archivos públicos directamente, por ejemplo `styles.css`, desde la carpeta `/public`.

## ¿Cómo funciona la persistencia en archivos planos?
El middleware utiliza `fs.appendFile()` para agregar una nueva línea a `logs/log.txt` por cada solicitud. El contenido anterior no se reemplaza.

## ¿Para qué sirve dotenv?
Permite leer configuración desde variables de entorno. El puerto se puede cambiar sin modificar el código fuente.

## ¿Por qué nodemon es devDependency?
Porque solo se necesita durante el desarrollo para reiniciar automáticamente el servidor cuando cambia el código. La aplicación puede funcionar en producción sin nodemon.

## ¿Por qué `app.js`?
Porque representa la configuración principal de la aplicación Express y deja una estructura clara para separar posteriormente el arranque del servidor, pruebas o configuraciones adicionales.

## ¿Qué devuelve cada ruta?
- `GET /` devuelve HTML.
- `GET /status` devuelve JSON.
- Los archivos de `/public` son servidos como contenido estático.

## ¿Cómo queda preparado para los módulos 7 y 8?
La estructura modular permite agregar base de datos, ORM, CRUD, autenticación JWT, subida de archivos y una API REST sin tener que reconstruir la base del servidor.
