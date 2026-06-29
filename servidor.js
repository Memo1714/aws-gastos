const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Conexión a BD con manejo de errores
require('./src/database'); 

// Middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.text());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Rutas
app.use(require('./src/routes/server.routes'));

// Iniciar servidor
app.listen(port, () => {
    console.log('Servidor corriendo en puerto ' + port);
});