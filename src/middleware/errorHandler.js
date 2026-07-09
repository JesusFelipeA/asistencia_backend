function notFound(req, res, next) {
  res.status(404).json({ mensaje: `Ruta no encontrada: ${req.originalUrl}` });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error("[ERROR]", err);

  if (err.name === "ValidationError") {
    return res.status(400).json({ mensaje: "Error de validación.", detalle: err.message });
  }

  if (err.code === 11000) {
    const campo = Object.keys(err.keyValue || {})[0];
    return res.status(409).json({ mensaje: `El valor de '${campo}' ya está registrado.` });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ mensaje: `Identificador inválido: ${err.value}` });
  }

  const status = err.statusCode || 500;
  res.status(status).json({ mensaje: err.message || "Error interno del servidor." });
}

module.exports = { notFound, errorHandler };
