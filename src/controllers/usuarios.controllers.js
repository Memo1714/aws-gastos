const Usuario = require('../models/Usuario');
const usuariosControllers = {};

// Obtener todos los usuarios
usuariosControllers.getUsuarios = async (req, res) => {
    const usuarios = await Usuario.find();
    res.json(usuarios);
};

// Agregar un nuevo usuario
usuariosControllers.addUsuario = async (req, res) => {
    const nuevoUsuario = new Usuario(req.body);
    await nuevoUsuario.save();
    res.json({ mensaje: "Usuario registrado exitosamente" });
};

module.exports = usuariosControllers;