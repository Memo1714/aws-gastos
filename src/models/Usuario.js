const { Schema, model } = require('mongoose');

const UsuarioSchema = new Schema({
    nombre: { type: String, required: true },
    cedula: { type: Number, required: true },
    email: { type: String, required: true },
    periodo: { type: Number },
    gastos: { type: Array },
    ingresos: { type: Number }
});

module.exports = model('Usuario', UsuarioSchema);