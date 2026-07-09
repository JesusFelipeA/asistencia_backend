const { Router } = require("express");
const { body } = require("express-validator");
const validar = require("../middleware/validate");
const { protegerRuta, permitirRoles } = require("../middleware/auth");
const notificacionController = require("../controllers/notificacionController");

const router = Router();
router.use(protegerRuta);

/**
 * @openapi
 * /notificaciones:
 *   get:
 *     tags: [Notificaciones]
 *     summary: Listar notificaciones (filtros por usuario, dispositivo, estado de lectura)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de notificaciones }
 */
router.get("/", notificacionController.listar);

/**
 * @openapi
 * /notificaciones:
 *   post:
 *     tags: [Notificaciones]
 *     summary: Enviar una notificación/recordatorio a uno o varios dispositivos (solo administrador)
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [titulo, mensaje]
 *             properties:
 *               id_usuarios: { type: array, items: { type: string } }
 *               id_dispositivo: { type: string }
 *               titulo: { type: string }
 *               mensaje: { type: string }
 *               tipo: { type: string, enum: [recordatorio, alerta, informativo] }
 *     responses:
 *       201: { description: Notificación(es) enviada(s) }
 */
router.post(
  "/",
  permitirRoles("administrador"),
  [body("titulo").notEmpty(), body("mensaje").notEmpty()],
  validar,
  notificacionController.enviar
);

/**
 * @openapi
 * /notificaciones/{id}/leida:
 *   patch:
 *     tags: [Notificaciones]
 *     summary: Marcar una notificación como leída (desde el wearable)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Notificación marcada como leída }
 */
router.patch("/:id/leida", notificacionController.marcarLeida);

module.exports = router;
