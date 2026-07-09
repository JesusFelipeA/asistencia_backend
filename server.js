require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 4000;

async function iniciar() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`[SERVER] Escuchando en http://localhost:${PORT}`);
    console.log(`[SERVER] Documentación Swagger en http://localhost:${PORT}/api/docs`);
  });
}

iniciar();
