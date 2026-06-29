const express = require('express');
const router = express.Router();


const gasto    = require('../controllers/gastos.controllers');
const usuario  = require('../controllers/usuarios.controllers');


router.get('/misitio', (req, res) => {
    res.send('Bienvenido Backend Cálculo de Gastos');
});


router.get('/misitio/about', (req, res) => {
    res.send('<h1>Acerca de nosotros</h1>');
});


router.get('/misitio/contactos', (req, res) => {
    res.sendFile('./contacto.avif', {
        root: __dirname + '/../../'
    });
});


router.get('/misitio/gastos', gasto.getGastos);


router.post('/misitio/gastos', gasto.addGasto);
router.put('/misitio/gastos/:id', gasto.updateGasto);

router.delete('/misitio/gastos/:id', gasto.deleteGasto);



router.get('/misitio/usuarios', usuario.getUsuarios);

router.post('/misitio/usuarios', usuario.addUsuario);


router.post('/misitio/calculos', (req, res) => {
    console.log('Body recibido:', req.body);
    res.send('Cálculo impuesto a la renta');
});


router.use((req, res) => {
    res.status(404).send('No se encontró la página');
});

module.exports = router;
