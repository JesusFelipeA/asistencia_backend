const mongoose = require("mongoose");

const lecturaSensorSchema = new mongoose.Schema(
  {
    id_dispositivo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Dispositivo",
      required: true,
    },
    tipo_sensor: {
      type: String,
      enum: ["gps", "acelerometro", "bateria"],
      required: true,
    },
    valor: { type: mongoose.Schema.Types.Mixed, required: true },
    unidad: { type: String },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

lecturaSensorSchema.index({ id_dispositivo: 1, timestamp: -1 });

module.exports = mongoose.model("LecturaSensor", lecturaSensorSchema);
