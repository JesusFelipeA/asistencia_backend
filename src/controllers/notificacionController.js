const Notificacion = require("../models/Notificacion");
const Usuario = require("../models/Usuario");

// GET /api/notificaciones?id_usuario=&id_dispositivo=
async function listar(req, res, next) {
  try {
    const { id_usuario, id_dispositivo, estado_lectura } = req.query;
    const filtro = {};
    if (id_usuario) filtro.id_usuario = id_usuario;
    if (id_dispositivo) filtro.id_dispositivo = id_dispositivo;
    if (estado_lectura !== undefined) filtro.estado_lectura = estado_lectura === "true";

    const notificaciones = await Notificacion.find(filtro).sort({ fecha_envio: -1 });
    res.json(notificaciones);
  } catch (err) {
    next(err);
  }
}

// POST /api/notificaciones  (enviar a un usuario o a varios: { id_usuarios: [...] })
async function enviar(req, res, next) {
  try {
    const { id_usuarios, id_dispositivo, titulo, mensaje, tipo } = req.body;

    let destinatarios = id_usuarios;
    if (!destinatarios || destinatarios.length === 0) {
      // Difusión general: enviar a todos los usuarios activos
      const todos = await Usuario.find({ estado: true }).select("_id");
      destinatarios = todos.map((u) => u._id);
    }

    const documentos = destinatarios.map((id_usuario) => ({
      id_usuario,
      id_dispositivo,
      titulo,
      mensaje,
      tipo,
    }));

    const creadas = await Notificacion.insertMany(documentos);
    res.status(201).json({ mensaje: `Notificación enviada a ${creadas.length} usuario(s).`, notificaciones: creadas });
  } catch (err) {
    next(err);
  }
}

// PATCH /api/notificaciones/:id/leida
async function marcarLeida(req, res, next) {
  try {
    const notificacion = await Notificacion.findByIdAndUpdate(
      req.params.id,
      { estado_lectura: true },
      { new: true }
    );
    if (!notificacion) return res.status(404).json({ mensaje: "Notificación no encontrada." });
    res.json(notificacion);
  } catch (err) {
    next(err);
  }
}

module.exports = { listar, enviar, marcarLeida };
