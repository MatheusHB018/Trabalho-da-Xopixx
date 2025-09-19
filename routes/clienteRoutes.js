const express = require('express');
const router = express.Router();
const path = require('path');
const clienteController = require('../controllers/clienteController');

router.get('/cadastrar', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/cadastrar-cliente.html'));
});

router.post('/', clienteController.cadastrarCliente);

router.get('/', clienteController.visualizarClientes);

module.exports = router;