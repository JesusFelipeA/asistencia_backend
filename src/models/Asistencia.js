const mongoose = require("mongoose");

const asistenciaSchema = new mongoose.Schema(
  {
    id_usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },
    id_dispositivo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Dispositivo",
      required: true,
    },
    fecha: { type: Date, required: true, default: Date.now },
    hora_entrada: { type: Date },
    hora_salida: { type: Date },
    metodo_registro: {
      type: String,
      enum: ["manual", "automatico"],
      default: "manual",
    },
    ubicacion: {
      lat: { type: Number },
      lng: { type: Number },
    },
  },
  { timestamps: true }
);

asistenciaSchema.index({ id_usuario: 1, fecha: -1 });

module.exports = mongoose.model("Asistencia", asistenciaSchema);
