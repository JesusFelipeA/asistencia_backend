const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API - Sistema de Control de Asistencia Inteligente",
      version: "1.0.0",
      description:
        "API REST para el registro de asistencia mediante dispositivos wearables, administración de usuarios, dispositivos, notificaciones y reportes.",
    },
    servers: [{ url: "/api", description: "Servidor principal" }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ["./src/routes/*.js"],
};

module.exports = swaggerJsdoc(options);
