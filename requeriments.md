==================================================
## PROYECTO: Express App en Docker
==================================================

DESCRIPCIÓN:
-------------
Este proyecto implementa un servidor básico con Node.js y Express,
contenedorizado mediante Docker y orquestado con Docker Compose.
El objetivo es servir archivos estáticos y exponer una ruta API simple
para verificar el correcto funcionamiento del entorno Dockerizado.

==================================================
## REQUISITOS DEL SISTEMA:
-----------------------
1. Docker Desktop instalado y en ejecución.
   - Versión recomendada: Docker Desktop 4.x o superior.
   - Incluir soporte para Docker Engine y Docker Compose.

2. Navegador web actualizado (Chrome, Edge, Firefox, etc.).

3. (Opcional) Editor de texto o IDE como Visual Studio Code.

==================================================
## ESTRUCTURA DEL PROYECTO SUS ARCHIVOS PRINCIPALES:
-----------------------------------
.
├── Dockerfile
├── docker-compose.yml
├── package.json
├── app.js
└── public/
    └── index.html (archivos estáticos opcionales)

==================================================
## DESCRIPCIÓN DE ARCHIVOS CLAVE:
------------------------------
- Dockerfile:
  Define la imagen de Node.js (versión 18-alpine),
  copia el código del proyecto dentro del contenedor
  e instala dependencias de producción.

- docker-compose.yml:
  Orquesta la construcción y ejecución del contenedor.
  Expone el puerto 3000 del contenedor al host (localhost).

- app.js:
  Código principal del servidor Express.
  Sirve archivos estáticos desde /public y expone una ruta /api
  que responde con un mensaje JSON de prueba.

| Archivo | Descripción |
|----------|--------------|
| **app.js** | Código fuente principal del servidor Express. Define la ruta `/api` y sirve archivos estáticos desde la carpeta `public`. |
| **Dockerfile** | Instrucciones para construir la imagen de Node.js con el entorno de ejecución del proyecto. |
| **docker-compose.yml** | Orquesta la construcción y ejecución del contenedor, mapeando el puerto 3000 del contenedor al puerto 3000 del host. |
| **package.json** | Lista las dependencias del proyecto y los metadatos de Node.js. |
| **public/** | Carpeta opcional para archivos estáticos (HTML, CSS, imágenes, JS, etc.). |

==================================================
## ⚙️ Requisitos Previos

Antes de ejecutar el proyecto, asegurate de tener instalado lo siguiente:

- 🐳 **Docker Desktop** (recomendado v4.0 o superior)
- ⚙️ **Docker Engine** y **Docker Compose**
- 🌐 Navegador web moderno (Chrome, Edge o Firefox)
- 💻 **Visual Studio Code** o editor de texto similar
  
==================================================
## INSTRUCCIONES DE USO:
---------------------
1. Construir y levantar el servicio:
   $ docker-compose up --build

2. Verificar el log:
   Debe aparecer: "Servidor corriendo en http://localhost:3000"

3. Probar el servicio en el navegador:
   - Ruta principal (si existen archivos estáticos):
     http://localhost:3000/
   - Ruta API de prueba:
     http://localhost:3000/api

   Respuesta esperada:
     { "mensaje": "¡Hola desde Express en Docker!" }

4. Detener y eliminar contenedores:
   $ docker-compose down

==================================================
## 🧱 Funcionamiento Técnico

El servicio está compuesto por un solo contenedor (`express_app`) basado en la imagen oficial `node:18-alpine`.  
Cuando se levanta el servicio:

1. Docker crea una imagen personalizada con Node.js.
2. Copia los archivos del proyecto dentro del contenedor (`/app`).
3. Instala las dependencias definidas en `package.json`.
4. Expone el puerto **3000** del contenedor para acceso externo.
5. Ejecuta el servidor Express con `node app.js`.

==================================================
### Flujo de ejecución
Dockerfile ➜ Construye imagen con Node.js y dependencias
Compose ➜ Crea el contenedor express_app
Express ➜ Inicia servidor escuchando en puerto 3000
Navegador ➜ Accede a http://localhost:3000 o /api

==================================================
## NOTAS TÉCNICAS:
---------------
- Imagen base: node:18-alpine
- Puerto expuesto: 3000
- Carpeta de trabajo dentro del contenedor: /app
- Comando de ejecución: node app.js
- No requiere instalación manual de dependencias en el host.

==================================================
## AUTOR:
------
Proyecto de prueba y orquestación Docker realizado por Agustín Soto.
==================================================
