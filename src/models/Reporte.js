const mongoose = require("mongoose");

const reporteSchema = new mongoose.Schema(
  {
    id_usuario_admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },
    tipo_reporte: {
      type: String,
      enum: ["diario", "semanal", "por_usuario", "personalizado"],
      required: true,
    },
    parametros: { type: mongoose.Schema.Types.Mixed },
    fecha_generacion: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

module.exports = mongoose.model("Reporte", reporteSchema);
