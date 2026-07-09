const jwt = require("jsonwebtoken");

function protegerRuta(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ mensaje: "No autorizado. Token no proporcionado." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = payload; // { id, rol, correo }
    next();
  } catch (err) {
    return res.status(401).json({ mensaje: "Token inválido o expirado." });
  }
}

function permitirRoles(...rolesPermitidos) {
  return (req, res, next) => {
    if (!req.usuario || !rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({ mensaje: "No tienes permisos para esta acción." });
    }
    next();
  };
}

module.exports = { protegerRuta, permitirRoles };
