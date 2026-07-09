# API — Sistema de Control de Asistencia Inteligente

Backend REST (Node.js + Express 5 + MongoDB/Mongoose + JWT + Swagger) para el registro de
asistencia mediante dispositivos wearables, administración de usuarios/dispositivos, envío de
notificaciones y generación de reportes.

## Requisitos
- Node.js 18+
- Una base de datos MongoDB (Atlas o local)

## Instalación

```bash
npm install
cp .env.example .env
# edita .env con tu MONGO_URI y un JWT_SECRET propio
npm run dev
```

El servidor levanta en `http://localhost:4000`.
Documentación interactiva (Swagger): `http://localhost:4000/api/docs`

## Datos de prueba

```bash
npm run seed
```

Crea dos cuentas:
- `admin@utvt.edu.mx / 123456` (rol administrador)
- `estudiante@utvt.edu.mx / 123456` (rol estudiante), con un dispositivo ya vinculado.

## Autenticación
Todas las rutas (excepto `/auth/registro` y `/auth/login`) requieren el header:
```
Authorization: Bearer <token>
```
El token se obtiene al hacer login o registro.

## Endpoints principales

| Módulo | Método | Ruta | Descripción | Rol |
|---|---|---|---|---|
| Auth | POST | /api/auth/registro | Crear cuenta | público |
| Auth | POST | /api/auth/login | Iniciar sesión (app web) | público |
| Auth | POST | /api/auth/dispositivo | Autenticar un wearable por su identificador físico, sin contraseña | público |
| Auth | GET | /api/auth/perfil | Perfil del usuario autenticado | autenticado |
| Usuarios | GET | /api/usuarios | Listar / filtrar usuarios | autenticado |
| Usuarios | POST | /api/usuarios | Crear usuario | administrador |
| Usuarios | PUT | /api/usuarios/:id | Editar usuario | administrador |
| Usuarios | DELETE | /api/usuarios/:id | Baja lógica | administrador |
| Dispositivos | GET/POST | /api/dispositivos | Listar / registrar wearable | autenticado |
| Dispositivos | PATCH | /api/dispositivos/:id/sincronizar | Heartbeat desde el wearable | autenticado |
| Asistencia | POST | /api/asistencias/entrada | Registrar entrada (desde wearable) | autenticado |
| Asistencia | PATCH | /api/asistencias/:id/salida | Registrar salida | autenticado |
| Asistencia | GET | /api/asistencias | Consultar historial (filtros) | autenticado |
| Asistencia | GET | /api/asistencias/usuario/:id/hoy | Asistencia del día (dashboard wearable) | autenticado |
| Notificaciones | POST | /api/notificaciones | Enviar aviso a 1 o varios usuarios | administrador |
| Notificaciones | GET | /api/notificaciones | Listar notificaciones | autenticado |
| Notificaciones | PATCH | /api/notificaciones/:id/leida | Marcar como leída | autenticado |
| Sensores | POST | /api/sensores | Registrar lectura (gps/acelerometro/bateria) | autenticado |
| Sensores | GET | /api/sensores | Consultar lecturas | autenticado |
| Reportes | POST | /api/reportes/generar | Generar reporte de asistencia | administrador |
| Reportes | GET | /api/reportes | Listar reportes generados | administrador |

## Estructura del proyecto

```
src/
  config/      -> conexión a MongoDB y configuración de Swagger
  models/      -> esquemas Mongoose (Usuario, Dispositivo, Asistencia, Notificacion, LecturaSensor, Reporte)
  middleware/  -> autenticación JWT, validación, manejo global de errores
  controllers/ -> lógica de negocio de cada módulo
  routes/      -> definición de endpoints + documentación Swagger (JSDoc)
  utils/seed.js -> datos de prueba
server.js      -> punto de entrada
```

## Notas de diseño
- El registro de entrada evita duplicados: solo permite un registro de entrada por usuario por día.
- Las notificaciones pueden enviarse a una lista de usuarios (`id_usuarios`) o, si se omite, a todos los usuarios activos (difusión general).
- El endpoint de reportes calcula un resumen simple (total, retardos, a tiempo) — la regla de "retardo" (entrada después de las 9:00) es un ejemplo y puede ajustarse según las reglas de la institución.
- `POST /auth/dispositivo` no requiere contraseña a propósito: simula cómo un wearable real (sin teclado) se identifica ante el servidor usando su identificador físico, una vez que ya fue emparejado con un usuario desde la app web. La app wearable de este proyecto usa este endpoint en lugar de un login tradicional.
