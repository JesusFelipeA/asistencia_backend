const { Router } = require("express");
const { body } = require("express-validator");
const validar = require("../middleware/validate");
const { protegerRuta, permitirRoles } = require("../middleware/auth");
const dispositivoController = require("../controllers/dispositivoController");

const router = Router();
router.use(protegerRuta);

/**
 * @openapi
 * /dispositivos:
 *   get:
 *     tags: [Dispositivos]
 *     summary: Listar dispositivos wearables registrados
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de dispositivos }
 */
router.get("/", dispositivoController.listar);

/**
 * @openapi
 * /dispositivos/{id}:
 *   get:
 *     tags: [Dispositivos]
 *     summary: Obtener un dispositivo por ID
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Dispositivo encontrado }
 */
router.get("/:id", dispositivoController.obtener);

/**
 * @openapi
 * /dispositivos:
 *   post:
 *     tags: [Dispositivos]
 *     summary: Registrar y vincular un dispositivo wearable a un usuario
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       201: { description: Dispositivo creado }
 */
router.post(
  "/",
  [
    body("id_usuario").notEmpty(),
    body("nombre_dispositivo").notEmpty(),
    body("tipo").notEmpty(),
    body("identificador_unico").notEmpty(),
  ],
  validar,
  dispositivoController.crear
);

/**
 * @openapi
 * /dispositivos/{id}:
 *   put:
 *     tags: [Dispositivos]
 *     summary: Actualizar datos de un dispositivo
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Dispositivo actualizado }
 */
router.put("/:id", dispositivoController.actualizar);

/**
 * @openapi
 * /dispositivos/{id}/sincronizar:
 *   patch:
 *     tags: [Dispositivos]
 *     summary: Marcar sincronización/heartbeat del dispositivo (llamado desde el wearable)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Dispositivo sincronizado }
 */
router.patch("/:id/sincronizar", dispositivoController.sincronizar);

/**
 * @openapi
 * /dispositivos/{id}:
 *   delete:
 *     tags: [Dispositivos]
 *     summary: Eliminar un dispositivo (solo administrador)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Dispositivo eliminado }
 */
router.delete("/:id", permitirRoles("administrador"), dispositivoController.eliminar);

module.exports = router;
