const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error("[DB] MONGO_URI no está definido en el archivo .env");
    process.exit(1);
  }

  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(uri);
    console.log(`[DB] Conectado a MongoDB -> ${mongoose.connection.name}`);
  } catch (err) {
    console.error("[DB] Error al conectar a MongoDB:", err.message);
    process.exit(1);
  }

  mongoose.connection.on("disconnected", () => {
    console.warn("[DB] Conexión a MongoDB perdida");
  });
}

module.exports = connectDB;
