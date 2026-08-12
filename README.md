# TP Integrador JS — Parte 1 · Módulo 6

Aplicación web base construida con **Node.js** y **Express**. El objetivo de esta primera entrega es levantar un servidor funcional, organizar una arquitectura modular, servir contenido web, implementar rutas y registrar información mediante archivos planos.

## 1. Objetivos cumplidos

- Servidor desarrollado con Node.js y Express.
- Arquitectura modular con rutas, controladores, middlewares y servicios.
- Ruta pública `GET /` con respuesta HTML.
- Ruta pública `GET /status` con respuesta JSON.
- Archivos estáticos servidos mediante `express.static()` desde `/public`.
- Persistencia básica mediante `fs.appendFile()` en `logs/log.txt`.
- Puerto configurable mediante `dotenv`.
- Scripts `npm start` y `npm run dev`.
- Manejo básico de rutas inexistentes y errores.

## 2. Node.js y Express

**Node.js** permite ejecutar JavaScript fuera del navegador y es especialmente útil para construir servidores, APIs, herramientas de línea de comandos y aplicaciones orientadas a operaciones de entrada/salida.

**Express** se ejecuta sobre Node.js y agrega una capa de abstracción para resolver tareas comunes del backend de forma más simple: rutas, middlewares, parámetros, respuestas HTTP, archivos estáticos y organización modular.

### Flujo servidor–cliente

```mermaid
flowchart LR
    A[Cliente / Navegador] -->|Solicitud HTTP| B[Servidor Node.js + Express]
    B --> C[Middlewares]
    C --> D[Router]
    D --> E[Controller]
    E --> F[Service / lógica]
    E -->|HTML o JSON| B
    B -->|Respuesta HTTP| A
    C --> G[(logs/log.txt)]
```

## 3. Requisitos del sistema

- Node.js 18 o superior.
- npm incluido con Node.js.
- Terminal de comandos.

Comprobar versiones:

```bash
node -v
npm -v
```

## 4. Instalación

Clonar o descargar el proyecto y entrar a su carpeta:

```bash
cd TP_Integrador_JS_Modulo6
```

Instalar dependencias:

```bash
npm install
```

Opcionalmente, crear un archivo `.env` a partir de `.env.example`:

```env
PORT=3000
```

## 5. Ejecución

### Modo normal

```bash
npm start
```

Ejecuta `node app.js`. Se utiliza para iniciar la aplicación sin reinicio automático.

### Modo desarrollo

```bash
npm run dev
```

Ejecuta `nodemon app.js`. Se utiliza durante el desarrollo porque reinicia el servidor automáticamente cuando se modifica un archivo.

Al iniciar correctamente debe aparecer:

```text
Servidor iniciado en http://localhost:3000
```

## 6. Rutas disponibles

| Método | Ruta | Tipo | Descripción |
|---|---|---|---|
| GET | `/` | HTML | Página principal servida por Express. |
| GET | `/status` | JSON | Estado básico del servidor. |
| GET | `/styles.css` | Estático | Hoja de estilos servida desde `/public`. |

Ejemplo de `GET /status`:

```json
{
  "status": "success",
  "message": "Servidor funcionando correctamente",
  "data": {
    "application": "TP Integrador JS - Módulo 6",
    "online": true,
    "timestamp": "2026-01-01T12:00:00.000Z",
    "nodeVersion": "v18.x.x o superior"
  }
}
```

## 7. Persistencia en archivo plano

El middleware `middlewares/visitLogger.js` utiliza el módulo nativo `fs` y específicamente `fs.appendFile()` para agregar un registro por solicitud en:

```text
logs/log.txt
```

Formato mínimo del registro:

```text
fecha | hora | método ruta
```

Ejemplo:

```text
12-08-2026 | 10:30:10 | GET /
12-08-2026 | 10:30:14 | GET /status
12-08-2026 | 10:30:19 | GET /
```

Se eligieron las visitas HTTP como evento a registrar porque permiten demostrar de manera directa la persistencia básica solicitada en esta primera etapa y verificar qué rutas fueron utilizadas.

## 8. Estructura del proyecto

```text
TP_Integrador_JS_Modulo6/
├── app.js
├── package.json
├── .env.example
├── .gitignore
├── controllers/
│   └── mainController.js
├── routes/
│   └── router.js
├── middlewares/
│   ├── visitLogger.js
│   ├── notFound.js
│   └── errorHandler.js
├── services/
│   └── statusService.js
├── public/
│   ├── index.html
│   └── styles.css
├── logs/
│   └── log.txt
├── docs/
│   └── reflexion-tecnica.md
└── evidencias/
```

### ¿Por qué esta estructura?

Se utiliza una arquitectura modular para separar responsabilidades. Las rutas determinan qué endpoint recibe la solicitud; los controladores construyen la respuesta; los middlewares ejecutan tareas transversales; y los servicios alojan lógica reutilizable. Esta separación evita que `app.js` concentre toda la aplicación y prepara la base para agregar ORM, base de datos, JWT y API REST en las etapas siguientes.

## 9. ¿Por qué `app.js`?

Se eligió `app.js` porque el archivo representa la configuración principal de la aplicación Express. El nombre es habitual y permite diferenciar conceptualmente la aplicación de otros archivos que podrían agregarse en el futuro, como un archivo exclusivo para inicializar el servidor o para pruebas automatizadas.

## 10. Gestión de paquetes

Dependencias principales:

- `express`: servidor web, rutas y middlewares.
- `dotenv`: lectura de variables de entorno.
- `nodemon` como `devDependency`: reinicio automático durante el desarrollo.

Los paquetes de ejecución se separan de las herramientas exclusivas de desarrollo para mantener clara la función de cada dependencia.

## 11. Pruebas manuales sugeridas

Con el servidor iniciado:

```bash
curl http://localhost:3000/
curl http://localhost:3000/status
curl http://localhost:3000/status
```

Luego revisar:

```text
logs/log.txt
```

Debe contener al menos tres registros de acceso.

## 12. Evidencias

La carpeta `evidencias/` contiene capturas preparadas del servidor y las rutas principales. Para una entrega académica es recomendable volver a capturarlas localmente mostrando tu propia terminal y navegador.

## 13. Preparación para los módulos siguientes

Esta entrega no implementa todavía base de datos, ORM ni JWT porque esos elementos corresponden a las etapas posteriores del proyecto. La estructura queda preparada para incorporarlos sin reescribir la base del servidor.

## 14. Reflexión técnica

Existe una reflexión adicional en [`docs/reflexion-tecnica.md`](docs/reflexion-tecnica.md), donde se justifican las decisiones principales y la proyección de la arquitectura.

---

## Interfaz y recursos estáticos

La portada utiliza únicamente HTML, CSS y JavaScript nativo dentro de `/public`, sin agregar dependencias al backend. Además de presentar visualmente el proyecto, `script.js` consume el endpoint `/status` para mostrar el estado real del servidor, la versión de Node.js y la hora de la última respuesta. También incorpora cambio de tema y copia rápida del endpoint como mejoras pequeñas de experiencia de usuario.

Estas funciones son complementarias y no reemplazan los objetivos principales del módulo: servir contenido web desde Express, mantener una estructura modular y registrar accesos mediante archivos planos.
