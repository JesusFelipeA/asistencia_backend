const Asistencia = require("../models/Asistencia");
const Dispositivo = require("../models/Dispositivo");

function inicioDelDia(fecha = new Date()) {
  const d = new Date(fecha);
  d.setHours(0, 0, 0, 0);
  return d;
}
function finDelDia(fecha = new Date()) {
  const d = new Date(fecha);
  d.setHours(23, 59, 59, 999);
  return d;
}

// GET /api/asistencias  (consulta con filtros: usuario, dispositivo, rango de fechas)
async function listar(req, res, next) {
  try {
    const { id_usuario, id_dispositivo, desde, hasta } = req.query;
    const filtro = {};
    if (id_usuario) filtro.id_usuario = id_usuario;
    if (id_dispositivo) filtro.id_dispositivo = id_dispositivo;
    if (desde || hasta) {
      filtro.fecha = {};
      if (desde) filtro.fecha.$gte = new Date(desde);
      if (hasta) filtro.fecha.$lte = new Date(hasta);
    }

    const asistencias = await Asistencia.find(filtro)
      .populate("id_usuario", "nombre correo rol")
      .populate("id_dispositivo", "nombre_dispositivo tipo")
      .sort({ fecha: -1 });
    res.json(asistencias);
  } catch (err) {
    next(err);
  }
}

// POST /api/asistencias/entrada  (registrado desde el wearable)
async function registrarEntrada(req, res, next) {
  try {
    const { id_usuario, id_dispositivo, ubicacion, metodo_registro } = req.body;
    const hoy = new Date();

    const yaExiste = await Asistencia.findOne({
      id_usuario,
      fecha: { $gte: inicioDelDia(hoy), $lte: finDelDia(hoy) },
    });
    if (yaExiste) {
      return res.status(409).json({ mensaje: "Ya existe un registro de entrada para hoy.", asistencia: yaExiste });
    }

    const asistencia = await Asistencia.create({
      id_usuario,
      id_dispositivo,
      fecha: hoy,
      hora_entrada: hoy,
      metodo_registro: metodo_registro || "manual",
      ubicacion,
    });

    await Dispositivo.findByIdAndUpdate(id_dispositivo, {
      estado_conexion: "conectado",
      ultima_sincronizacion: hoy,
    });

    res.status(201).json(asistencia);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/asistencias/:id/salida
async function registrarSalida(req, res, next) {
  try {
    const asistencia = await Asistencia.findByIdAndUpdate(
      req.params.id,
      { hora_salida: new Date() },
      { new: true }
    );
    if (!asistencia) return res.status(404).json({ mensaje: "Registro de asistencia no encontrado." });
    res.json(asistencia);
  } catch (err) {
    next(err);
  }
}

// GET /api/asistencias/usuario/:id_usuario/hoy  (para el dashboard del wearable)
async function asistenciaDeHoy(req, res, next) {
  try {
    const hoy = new Date();
    const asistencia = await Asistencia.findOne({
      id_usuario: req.params.id_usuario,
      fecha: { $gte: inicioDelDia(hoy), $lte: finDelDia(hoy) },
    });
    res.json(asistencia || null);
  } catch (err) {
    next(err);
  }
}

module.exports = { listar, registrarEntrada, registrarSalida, asistenciaDeHoy };
