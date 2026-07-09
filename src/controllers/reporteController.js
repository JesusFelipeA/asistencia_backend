const Reporte = require("../models/Reporte");
const Asistencia = require("../models/Asistencia");

// GET /api/reportes
async function listar(req, res, next) {
  try {
    const reportes = await Reporte.find()
      .populate("id_usuario_admin", "nombre correo")
      .sort({ fecha_generacion: -1 });
    res.json(reportes);
  } catch (err) {
    next(err);
  }
}

// POST /api/reportes/generar
// body: { tipo_reporte, parametros: { desde, hasta, id_usuario } }
async function generar(req, res, next) {
  try {
    const { tipo_reporte, parametros = {} } = req.body;
    const { desde, hasta, id_usuario } = parametros;

    const filtro = {};
    if (id_usuario) filtro.id_usuario = id_usuario;
    if (desde || hasta) {
      filtro.fecha = {};
      if (desde) filtro.fecha.$gte = new Date(desde);
      if (hasta) filtro.fecha.$lte = new Date(hasta);
    }

    const registros = await Asistencia.find(filtro)
      .populate("id_usuario", "nombre correo rol")
      .populate("id_dispositivo", "nombre_dispositivo");

    const totalRegistros = registros.length;
    const retardos = registros.filter((r) => {
      if (!r.hora_entrada) return false;
      const hora = new Date(r.hora_entrada).getHours();
      return hora >= 9; // regla simple de ejemplo: entrada después de las 9:00
    }).length;

    const reporte = await Reporte.create({
      id_usuario_admin: req.usuario.id,
      tipo_reporte,
      parametros,
    });

    res.status(201).json({
      reporte,
      resumen: { totalRegistros, retardos, aTiempo: totalRegistros - retardos },
      registros,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { listar, generar };
