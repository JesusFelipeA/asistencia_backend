const { Router } = require("express");
const { body } = require("express-validator");
const validar = require("../middleware/validate");
const { protegerRuta } = require("../middleware/auth");
const { registrar, login, autenticarDispositivo, perfil } = require("../controllers/authController");

const router = Router();

/**
 * @openapi
 * /auth/registro:
 *   post:
 *     tags: [Auth]
 *     summary: Registrar un nuevo usuario (estudiante, empleado o administrador)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, correo, password]
 *             properties:
 *               nombre: { type: string }
 *               correo: { type: string }
 *               password: { type: string }
 *               rol: { type: string, enum: [estudiante, empleado, administrador] }
 *     responses:
 *       201: { description: Usuario creado }
 *       409: { description: Correo ya registrado }
 */
router.post(
  "/registro",
  [
    body("nombre").notEmpty().withMessage("El nombre es obligatorio."),
    body("correo").isEmail().withMessage("Correo inválido."),
    body("password").isLength({ min: 6 }).withMessage("La contraseña debe tener al menos 6 caracteres."),
  ],
  validar,
  registrar
);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Iniciar sesión
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [correo, password]
 *             properties:
 *               correo: { type: string }
 *               password: { type: string }
 *     responses:
 *       200: { description: Login exitoso, devuelve token JWT }
 *       401: { description: Credenciales inválidas }
 */
router.post(
  "/login",
  [body("correo").isEmail(), body("password").notEmpty()],
  validar,
  login
);

/**
 * @openapi
 * /auth/dispositivo:
 *   post:
 *     tags: [Auth]
 *     summary: >
 *       Autenticar un wearable por su identificador físico, sin contraseña.
 *       Simula cómo un smartwatch/smartband real se identifica ante el servidor
 *       usando el emparejamiento hecho previamente desde la app web (no tiene
 *       teclado para escribir usuario/contraseña).
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [identificador_unico]
 *             properties:
 *               identificador_unico: { type: string, example: "DEV-0001" }
 *     responses:
 *       200: { description: Dispositivo reconocido, devuelve usuario, dispositivo y token JWT }
 *       404: { description: Dispositivo no vinculado a ningún usuario }
 *       403: { description: Usuario vinculado inactivo }
 */
router.post(
  "/dispositivo",
  [body("identificador_unico").notEmpty().withMessage("Falta el identificador del dispositivo.")],
  validar,
  autenticarDispositivo
);

/**
 * @openapi
 * /auth/perfil:
 *   get:
 *     tags: [Auth]
 *     summary: Obtener el perfil del usuario autenticado
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Datos del usuario }
 */
router.get("/perfil", protegerRuta, perfil);

module.exports = router;
