const mongoose = require("mongoose");

const dispositivoSchema = new mongoose.Schema(
  {
    id_usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },
    nombre_dispositivo: { type: String, required: true, trim: true },
    tipo: { type: String, required: true, trim: true }, // smartwatch, band, etc.
    identificador_unico: { type: String, required: true, unique: true, trim: true },
    estado_conexion: {
      type: String,
      enum: ["conectado", "desconectado"],
      default: "desconectado",
    },
    ultima_sincronizacion: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Dispositivo", dispositivoSchema);
