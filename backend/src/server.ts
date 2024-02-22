import express from 'express';
import payload from 'payload';
import cors from 'cors'; // Importa el paquete CORS

require('dotenv').config();
const app = express();

// Configura CORS
app.use(cors({
  origin: 'http://localhost:3000', // Asegúrate de cambiar esto por el dominio correcto de tu front-end
  credentials: true, // Si necesitas enviar cookies o headers de autenticación
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // Los métodos HTTP permitidos
  allowedHeaders: ['Content-Type', 'Authorization'] // Los headers permitidos
}));

// Redirect root to Admin panel
app.get('/', (_, res) => {
  res.redirect('/admin');
});

const start = async () => {
  // Initialize Payload
  await payload.init({
    secret: process.env.PAYLOAD_SECRET,
    express: app,
    onInit: async () => {
      payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`);
    },
  });

  // Add your own express routes here

  app.listen(3001);
};

start();
