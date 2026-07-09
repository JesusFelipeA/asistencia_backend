const { Router } = require("express");

const authRoutes = require("./authRoutes");
const usuarioRoutes = require("./usuarioRoutes");
const dispositivoRoutes = require("./dispositivoRoutes");
const asistenciaRoutes = require("./asistenciaRoutes");
const notificacionRoutes = require("./notificacionRoutes");
const lecturaSensorRoutes = require("./lecturaSensorRoutes");
const reporteRoutes = require("./reporteRoutes");

const router = Router();

router.use("/auth", authRoutes);
router.use("/usuarios", usuarioRoutes);
router.use("/dispositivos", dispositivoRoutes);
router.use("/asistencias", asistenciaRoutes);
router.use("/notificaciones", notificacionRoutes);
router.use("/sensores", lecturaSensorRoutes);
router.use("/reportes", reporteRoutes);

module.exports = router;
