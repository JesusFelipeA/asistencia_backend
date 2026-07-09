const LecturaSensor = require("../models/LecturaSensor");
const Dispositivo = require("../models/Dispositivo");

// POST /api/sensores  (el wearable envía una lectura: gps, acelerometro, bateria)
async function registrar(req, res, next) {
  try {
    const { id_dispositivo, tipo_sensor, valor, unidad } = req.body;

    const lectura = await LecturaSensor.create({ id_dispositivo, tipo_sensor, valor, unidad });

    await Dispositivo.findByIdAndUpdate(id_dispositivo, {
      estado_conexion: "conectado",
      ultima_sincronizacion: new Date(),
    });

    res.status(201).json(lectura);
  } catch (err) {
    next(err);
  }
}

// GET /api/sensores?id_dispositivo=&tipo_sensor=&limite=
async function listar(req, res, next) {
  try {
    const { id_dispositivo, tipo_sensor, limite } = req.query;
    const filtro = {};
    if (id_dispositivo) filtro.id_dispositivo = id_dispositivo;
    if (tipo_sensor) filtro.tipo_sensor = tipo_sensor;

    const lecturas = await LecturaSensor.find(filtro)
      .sort({ timestamp: -1 })
      .limit(Number(limite) || 50);
    res.json(lecturas);
  } catch (err) {
    next(err);
  }
}

module.exports = { registrar, listar };
