const Cliente = require('../models/clienteModel');

exports.visualizarClientes = async (req, res) => {
    try {
        const clientes = await Cliente.find();
        res.render('visualizar-cliente', { clientes: clientes });
    } catch (err) {
        res.status(500).send(err);
    }
};

exports.cadastrarCliente = async (req, res) => {
    try {
        const novoCliente = new Cliente(req.body);
        await novoCliente.save();
        res.redirect('/clientes');
    } catch (err) {
        res.status(500).send(err);
    }
};