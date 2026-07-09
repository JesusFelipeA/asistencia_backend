const bcrypt = require("bcryptjs");
const Usuario = require("../models/Usuario");

// GET /api/usuarios
async function listar(req, res, next) {
  try {
    const { rol, estado, search } = req.query;
    const filtro = {};
    if (rol) filtro.rol = rol;
    if (estado !== undefined) filtro.estado = estado === "true";
    if (search) {
      filtro.$or = [
        { nombre: { $regex: search, $options: "i" } },
        { correo: { $regex: search, $options: "i" } },
      ];
    }
    const usuarios = await Usuario.find(filtro).sort({ fecha_registro: -1 });
    res.json(usuarios);
  } catch (err) {
    next(err);
  }
}

// GET /api/usuarios/:id
async function obtener(req, res, next) {
  try {
    const usuario = await Usuario.findById(req.params.id);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });
    res.json(usuario);
  } catch (err) {
    next(err);
  }
}

// POST /api/usuarios  (alta por administrador)
async function crear(req, res, next) {
  try {
    const { nombre, correo, password, rol, matricula_empleado, estado } = req.body;

    const existente = await Usuario.findOne({ correo });
    if (existente) return res.status(409).json({ mensaje: "Ya existe un usuario con ese correo." });

    const password_hash = await bcrypt.hash(password, 10);
    const usuario = await Usuario.create({
      nombre,
      correo,
      password_hash,
      rol,
      matricula_empleado,
      estado,
    });
    res.status(201).json(usuario.toSafeObject());
  } catch (err) {
    next(err);
  }
}

// PUT /api/usuarios/:id
async function actualizar(req, res, next) {
  try {
    const { nombre, correo, rol, matricula_empleado, estado, password } = req.body;
    const datos = { nombre, correo, rol, matricula_empleado, estado };

    if (password) {
      datos.password_hash = await bcrypt.hash(password, 10);
    }

    const usuario = await Usuario.findByIdAndUpdate(req.params.id, datos, {
      new: true,
      runValidators: true,
    });
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });
    res.json(usuario);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/usuarios/:id (baja lógica)
async function eliminar(req, res, next) {
  try {
    const usuario = await Usuario.findByIdAndUpdate(
      req.params.id,
      { estado: false },
      { new: true }
    );
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });
    res.json({ mensaje: "Usuario dado de baja correctamente.", usuario });
  } catch (err) {
    next(err);
  }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
