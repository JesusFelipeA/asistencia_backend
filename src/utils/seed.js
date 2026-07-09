require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");
const Usuario = require("../models/Usuario");
const Dispositivo = require("../models/Dispositivo");

async function seed() {
  await connectDB();

  await Promise.all([Usuario.deleteMany({}), Dispositivo.deleteMany({})]);

  const password_hash = await bcrypt.hash("123456", 10);

  const admin = await Usuario.create({
    nombre: "Admin General",
    correo: "admin@utvt.edu.mx",
    password_hash,
    rol: "administrador",
  });

  const estudiante = await Usuario.create({
    nombre: "Jesús Estudiante",
    correo: "estudiante@utvt.edu.mx",
    password_hash,
    rol: "estudiante",
    matricula_empleado: "2023030999",
  });

  await Dispositivo.create({
    id_usuario: estudiante._id,
    nombre_dispositivo: "Band de Jesús",
    tipo: "smartband",
    identificador_unico: "DEV-0001",
  });

  console.log("Datos de prueba creados:");
  console.log("  admin@utvt.edu.mx / 123456 (administrador)");
  console.log("  estudiante@utvt.edu.mx / 123456 (estudiante)");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
