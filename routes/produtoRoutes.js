const express = require('express');
const router = express.Router();
const path = require('path');
const produtoController = require('../controllers/produtoController');

router.get('/cadastrar', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/cadastrar-produto.html'));
});

router.post('/', produtoController.cadastrarProduto);

router.get('/', produtoController.visualizarProdutos);

module.exports = router;