const { Router } = require("express");
const { body } = require("express-validator");
const validar = require("../middleware/validate");
const { protegerRuta, permitirRoles } = require("../middleware/auth");
const usuarioController = require("../controllers/usuarioController");

const router = Router();
router.use(protegerRuta);

/**
 * @openapi
 * /usuarios:
 *   get:
 *     tags: [Usuarios]
 *     summary: Listar usuarios (con filtros opcionales rol, estado, search)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de usuarios }
 */
router.get("/", usuarioController.listar);

/**
 * @openapi
 * /usuarios/{id}:
 *   get:
 *     tags: [Usuarios]
 *     summary: Obtener un usuario por ID
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Usuario encontrado }
 *       404: { description: No encontrado }
 */
router.get("/:id", usuarioController.obtener);

/**
 * @openapi
 * /usuarios:
 *   post:
 *     tags: [Usuarios]
 *     summary: Crear un usuario (solo administrador)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       201: { description: Usuario creado }
 */
router.post(
  "/",
  permitirRoles("administrador"),
  [
    body("nombre").notEmpty(),
    body("correo").isEmail(),
    body("password").isLength({ min: 6 }),
  ],
  validar,
  usuarioController.crear
);

/**
 * @openapi
 * /usuarios/{id}:
 *   put:
 *     tags: [Usuarios]
 *     summary: Actualizar un usuario (solo administrador)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Usuario actualizado }
 */
router.put("/:id", permitirRoles("administrador"), usuarioController.actualizar);

/**
 * @openapi
 * /usuarios/{id}:
 *   delete:
 *     tags: [Usuarios]
 *     summary: Dar de baja a un usuario (solo administrador)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Usuario dado de baja }
 */
router.delete("/:id", permitirRoles("administrador"), usuarioController.eliminar);

module.exports = router;
