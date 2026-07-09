const { Router } = require("express");
const { body } = require("express-validator");
const validar = require("../middleware/validate");
const { protegerRuta } = require("../middleware/auth");
const asistenciaController = require("../controllers/asistenciaController");

const router = Router();
router.use(protegerRuta);

/**
 * @openapi
 * /asistencias:
 *   get:
 *     tags: [Asistencia]
 *     summary: Consultar registros de asistencia (filtros por usuario, dispositivo y rango de fechas)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de registros de asistencia }
 */
router.get("/", asistenciaController.listar);

/**
 * @openapi
 * /asistencias/usuario/{id_usuario}/hoy:
 *   get:
 *     tags: [Asistencia]
 *     summary: Obtener el registro de asistencia del día actual para un usuario
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Registro de hoy (o null) }
 */
router.get("/usuario/:id_usuario/hoy", asistenciaController.asistenciaDeHoy);

/**
 * @openapi
 * /asistencias/entrada:
 *   post:
 *     tags: [Asistencia]
 *     summary: Registrar entrada de asistencia desde el dispositivo wearable
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [id_usuario, id_dispositivo]
 *             properties:
 *               id_usuario: { type: string }
 *               id_dispositivo: { type: string }
 *               metodo_registro: { type: string, enum: [manual, automatico] }
 *               ubicacion:
 *                 type: object
 *                 properties:
 *                   lat: { type: number }
 *                   lng: { type: number }
 *     responses:
 *       201: { description: Entrada registrada }
 *       409: { description: Ya existe un registro de entrada para hoy }
 */
router.post(
  "/entrada",
  [body("id_usuario").notEmpty(), body("id_dispositivo").notEmpty()],
  validar,
  asistenciaController.registrarEntrada
);

/**
 * @openapi
 * /asistencias/{id}/salida:
 *   patch:
 *     tags: [Asistencia]
 *     summary: Registrar salida de un registro de asistencia existente
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Salida registrada }
 */
router.patch("/:id/salida", asistenciaController.registrarSalida);

module.exports = router;
