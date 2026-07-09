const { Router } = require("express");
const { body } = require("express-validator");
const validar = require("../middleware/validate");
const { protegerRuta } = require("../middleware/auth");
const lecturaSensorController = require("../controllers/lecturaSensorController");

const router = Router();
router.use(protegerRuta);

/**
 * @openapi
 * /sensores:
 *   get:
 *     tags: [Sensores]
 *     summary: Consultar lecturas de sensores de un dispositivo
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de lecturas }
 */
router.get("/", lecturaSensorController.listar);

/**
 * @openapi
 * /sensores:
 *   post:
 *     tags: [Sensores]
 *     summary: Registrar una lectura de sensor enviada por el wearable (GPS, acelerómetro, batería)
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [id_dispositivo, tipo_sensor, valor]
 *             properties:
 *               id_dispositivo: { type: string }
 *               tipo_sensor: { type: string, enum: [gps, acelerometro, bateria] }
 *               valor: {}
 *               unidad: { type: string }
 *     responses:
 *       201: { description: Lectura registrada }
 */
router.post(
  "/",
  [
    body("id_dispositivo").notEmpty(),
    body("tipo_sensor").isIn(["gps", "acelerometro", "bateria"]),
    body("valor").exists(),
  ],
  validar,
  lecturaSensorController.registrar
);

module.exports = router;
