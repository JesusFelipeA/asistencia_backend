const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const usuarioSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    correo: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password_hash: { type: String, required: true, select: false },
    rol: {
      type: String,
      enum: ["estudiante", "empleado", "administrador"],
      default: "estudiante",
    },
    matricula_empleado: { type: String, trim: true },
    estado: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: "fecha_registro", updatedAt: "fecha_actualizacion" } }
);

usuarioSchema.methods.compararPassword = function (passwordPlano) {
  return bcrypt.compare(passwordPlano, this.password_hash);
};

usuarioSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password_hash;
  return obj;
};

module.exports = mongoose.model("Usuario", usuarioSchema);
