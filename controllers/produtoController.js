const Produto = require('../models/produtoModel');

exports.visualizarProdutos = async (req, res) => {
    try {
        const produtos = await Produto.find();
        res.render('visualizar-produto', { produtos: produtos });
    } catch (err) {
        res.status(500).send(err);
    }
};

exports.cadastrarProduto = async (req, res) => {
    try {
        const novoProduto = new Produto(req.body);
        await novoProduto.save();
        res.redirect('/produto');
    } catch (err) {
        res.status(500).send(err);
    }
};