const mongoose = require('mongoose');

const URI = 'mongodb+srv://Esteban:1234@cluster0.vdhv9rz.mongodb.net/bd_gastos?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(URI)
    .then(() => console.log('¡Conectado exitosamente a MongoDB Atlas!'))
    .catch(err => console.error('Error al conectar a Atlas:', err));

module.exports = mongoose;