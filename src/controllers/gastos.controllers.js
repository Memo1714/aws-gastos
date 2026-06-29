const Gasto = require('../models/Gasto');
const gastosControllers = {};

// Obtener todos los gastos
gastosControllers.getGastos = async (req, res) => {
    const gastos = await Gasto.find();
    res.json(gastos);
};

// Agregar un nuevo gasto
gastosControllers.addGasto = async (req, res) => {
    const nuevoGasto = new Gasto(req.body);
    await nuevoGasto.save();
    res.json({ mensaje: "Gasto guardado exitosamente" });
};

// Actualizar un gasto por ID
gastosControllers.updateGasto = async (req, res) => {
    await Gasto.findByIdAndUpdate(req.params.id, req.body);
    res.json({ mensaje: "Gasto actualizado" });
};

// Eliminar un gasto por ID
gastosControllers.deleteGasto = async (req, res) => {
    await Gasto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Gasto eliminado" });
};

module.exports = gastosControllers;