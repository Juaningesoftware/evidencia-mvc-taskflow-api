# Sistema de Gestión de Tareas - Evidencia MVC

Este proyecto consiste en una API REST construida con Node.js y Express para la gestión de tareas y equipos de trabajo. La aplicación implementa el patrón de diseño Modelo-Vista-Controlador (MVC) y utiliza PostgreSQL como sistema de gestión de base de datos.

## Estructura del Proyecto

- /src: Contiene el código fuente de la aplicación.
  - /controllers: Lógica de manejo de peticiones y respuestas.
  - /models: Consultas SQL y comunicación con la base de datos.
  - /routes: Definición de los endpoints de la API.
  - /db: Configuración de la conexión mediante el pool de pg.
- .env: Variables de entorno para credenciales de conexión.
- schema.sql: Definición de las tablas y relaciones de la base de datos.

## Requisitos y Configuración

1. Instalación de dependencias:
   Ejecutar el comando `npm install` para descargar los módulos necesarios.
   npm install pg dotenv
   pg: Es la librería necesaria para conectarte y hacer consultas a PostgreSQL.
   npm install -D nodemon (Opcional)
   nodemon: Reinicia el servidor automáticamente cada vez que guardas un cambio.
   npm install express, tambien instalar el bcrypt

2. Base de datos:
   Crear una base de datos en PostgreSQL denominada "taskflow".
   Ejecutar el archivo `schema.sql` para generar las tablas de usuarios, equipos y tareas.

3. Variables de entorno:
   Configurar el archivo `.env` con los siguientes parámetros:
   - DB_HOST=localhost
   - DB_PORT=5432
   - DB_USER=postgres
   - DB_PASSWORD=(tu_contraseña)
   - DB_NAME=taskflow
   - PORT=3000

## Ejecución del Servidor

Para iniciar la aplicación en modo de desarrollo, utilice el comando:
`npm run dev`

El servidor quedará a la escucha en http://localhost:3000.

## Endpoints de la API


- POST /auth/register: Registro de nuevos usuarios con encriptación de clave.
- POST /teams: Creación de equipos de trabajo.
- GET /tasks: Listado de tareas registradas.
- POST /tasks: Creación de nuevas tareas vinculadas a usuarios y equipos.
- PUT /tasks/:id: Actualización de estado y descripción de tareas.
- DELETE /tasks/:id: Eliminación de registros de tareas.

## Criterios y Buenas practicas
Criterios de Evaluacion 
Criterio Puntos 
Estructura MVC correcta (modelos, controladores y rutas separados) 
Autenticacion con bcrypt funcionando (register y login) 
CRUD completo de tareas (GET, POST, PUT, DELETE) 
Relaciones en base de datos correctamente definidas y utilizadas 
Codigo limpio, sin errores y buenas practicas 