const mongoose = require("mongoose");

const notificacionSchema = new mongoose.Schema(
  {
    id_usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },
    id_dispositivo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Dispositivo",
    },
    titulo: { type: String, required: true, trim: true },
    mensaje: { type: String, required: true, trim: true },
    tipo: {
      type: String,
      enum: ["recordatorio", "alerta", "informativo"],
      default: "informativo",
    },
    fecha_envio: { type: Date, default: Date.now },
    estado_lectura: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notificacion", notificacionSchema);
