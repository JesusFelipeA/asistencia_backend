const { Router } = require("express");
const { protegerRuta, permitirRoles } = require("../middleware/auth");
const reporteController = require("../controllers/reporteController");

const router = Router();
router.use(protegerRuta, permitirRoles("administrador"));

/**
 * @openapi
 * /reportes:
 *   get:
 *     tags: [Reportes]
 *     summary: Listar reportes generados
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de reportes }
 */
router.get("/", reporteController.listar);

/**
 * @openapi
 * /reportes/generar:
 *   post:
 *     tags: [Reportes]
 *     summary: Generar un reporte de asistencia (diario, semanal, por usuario)
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [tipo_reporte]
 *             properties:
 *               tipo_reporte: { type: string, enum: [diario, semanal, por_usuario, personalizado] }
 *               parametros:
 *                 type: object
 *                 properties:
 *                   desde: { type: string, format: date }
 *                   hasta: { type: string, format: date }
 *                   id_usuario: { type: string }
 *     responses:
 *       201: { description: Reporte generado con resumen de asistencia }
 */
router.post("/generar", reporteController.generar);

module.exports = router;
