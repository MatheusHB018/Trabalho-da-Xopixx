const express = require('express');
const router = express.Router();
const path = require('path');
const funcionarioController = require('../controllers/funcionarioController');

router.get('/cadastrar', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/cadastrar-funcionario.html'));
});

router.post('/', funcionarioController.cadastrarFuncionario);

router.get('/', funcionarioController.visualizarFuncionarios);

module.exports = router;