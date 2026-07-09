const Dispositivo = require("../models/Dispositivo");

// GET /api/dispositivos
async function listar(req, res, next) {
  try {
    const { id_usuario, estado_conexion } = req.query;
    const filtro = {};
    if (id_usuario) filtro.id_usuario = id_usuario;
    if (estado_conexion) filtro.estado_conexion = estado_conexion;

    const dispositivos = await Dispositivo.find(filtro)
      .populate("id_usuario", "nombre correo rol")
      .sort({ createdAt: -1 });
    res.json(dispositivos);
  } catch (err) {
    next(err);
  }
}

// GET /api/dispositivos/:id
async function obtener(req, res, next) {
  try {
    const dispositivo = await Dispositivo.findById(req.params.id).populate(
      "id_usuario",
      "nombre correo rol"
    );
    if (!dispositivo) return res.status(404).json({ mensaje: "Dispositivo no encontrado." });
    res.json(dispositivo);
  } catch (err) {
    next(err);
  }
}

// POST /api/dispositivos  (registrar/vincular dispositivo a un usuario)
async function crear(req, res, next) {
  try {
    const { id_usuario, nombre_dispositivo, tipo, identificador_unico } = req.body;

    const existente = await Dispositivo.findOne({ identificador_unico });
    if (existente) {
      return res.status(409).json({ mensaje: "Este dispositivo ya está registrado." });
    }

    const dispositivo = await Dispositivo.create({
      id_usuario,
      nombre_dispositivo,
      tipo,
      identificador_unico,
    });
    res.status(201).json(dispositivo);
  } catch (err) {
    next(err);
  }
}

// PUT /api/dispositivos/:id
async function actualizar(req, res, next) {
  try {
    const { nombre_dispositivo, tipo, estado_conexion } = req.body;
    const dispositivo = await Dispositivo.findByIdAndUpdate(
      req.params.id,
      { nombre_dispositivo, tipo, estado_conexion },
      { new: true, runValidators: true }
    );
    if (!dispositivo) return res.status(404).json({ mensaje: "Dispositivo no encontrado." });
    res.json(dispositivo);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/dispositivos/:id/sincronizar  (heartbeat desde el wearable)
async function sincronizar(req, res, next) {
  try {
    const dispositivo = await Dispositivo.findByIdAndUpdate(
      req.params.id,
      { estado_conexion: "conectado", ultima_sincronizacion: new Date() },
      { new: true }
    );
    if (!dispositivo) return res.status(404).json({ mensaje: "Dispositivo no encontrado." });
    res.json(dispositivo);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/dispositivos/:id
async function eliminar(req, res, next) {
  try {
    const dispositivo = await Dispositivo.findByIdAndDelete(req.params.id);
    if (!dispositivo) return res.status(404).json({ mensaje: "Dispositivo no encontrado." });
    res.json({ mensaje: "Dispositivo eliminado correctamente." });
  } catch (err) {
    next(err);
  }
}

module.exports = { listar, obtener, crear, actualizar, sincronizar, eliminar };
