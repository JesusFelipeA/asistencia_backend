const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Usuario = require("../models/Usuario");
const Dispositivo = require("../models/Dispositivo");

function generarToken(usuario) {
  return jwt.sign(
    { id: usuario._id, rol: usuario.rol, correo: usuario.correo },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "8h" }
  );
}

// POST /api/auth/registro
async function registrar(req, res, next) {
  try {
    const { nombre, correo, password, rol, matricula_empleado } = req.body;

    const existente = await Usuario.findOne({ correo });
    if (existente) {
      return res.status(409).json({ mensaje: "Ya existe un usuario con ese correo." });
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const usuario = await Usuario.create({
      nombre,
      correo,
      password_hash,
      rol,
      matricula_empleado,
    });

    const token = generarToken(usuario);
    res.status(201).json({ usuario: usuario.toSafeObject(), token });
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/login
async function login(req, res, next) {
  try {
    const { correo, password } = req.body;

    const usuario = await Usuario.findOne({ correo }).select("+password_hash");
    if (!usuario || !usuario.estado) {
      return res.status(401).json({ mensaje: "Credenciales inválidas." });
    }

    const passwordValido = await usuario.compararPassword(password);
    if (!passwordValido) {
      return res.status(401).json({ mensaje: "Credenciales inválidas." });
    }

    const token = generarToken(usuario);
    res.json({ usuario: usuario.toSafeObject(), token });
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/dispositivo
// Autenticación SIN credenciales: el propio wearable se identifica con su
// identificador físico (como haría un smartwatch/smartband real, que no
// tiene forma de teclear usuario/contraseña). El servidor ya sabe, por el
// emparejamiento hecho previamente desde la app web, a qué usuario pertenece.
async function autenticarDispositivo(req, res, next) {
  try {
    const { identificador_unico } = req.body;

    const dispositivo = await Dispositivo.findOne({ identificador_unico }).populate("id_usuario");
    if (!dispositivo) {
      return res.status(404).json({
        mensaje: "Este dispositivo no está vinculado a ningún usuario. Pide a un administrador que lo registre desde la aplicación web.",
      });
    }

    const usuario = dispositivo.id_usuario;
    if (!usuario || !usuario.estado) {
      return res.status(403).json({ mensaje: "El usuario vinculado a este dispositivo está inactivo." });
    }

    dispositivo.estado_conexion = "conectado";
    dispositivo.ultima_sincronizacion = new Date();
    await dispositivo.save();

    const token = generarToken(usuario);
    res.json({
      usuario: usuario.toSafeObject(),
      dispositivo,
      token,
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/auth/perfil
async function perfil(req, res, next) {
  try {
    const usuario = await Usuario.findById(req.usuario.id);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });
    res.json(usuario.toSafeObject());
  } catch (err) {
    next(err);
  }
}

module.exports = { registrar, login, autenticarDispositivo, perfil };
