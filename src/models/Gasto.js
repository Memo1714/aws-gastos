const { Schema, model } = require('mongoose');

const GastoSchema = new Schema({
    gasto: { type: String, required: true },
    monto: { type: Number, required: true },
    informacion: { type: String }
});

module.exports = model('Gasto', GastoSchema);