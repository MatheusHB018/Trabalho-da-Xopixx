const Funcionario = require('../models/funcionarioModel');

exports.visualizarFuncionarios = async (req, res) => {
    try {
        const funcionarios = await Funcionario.find();
        res.render('visualizar-funcionario', { funcionarios: funcionarios });
    } catch (err) {
        res.status(500).send(err);
    }
};

exports.cadastrarFuncionario = async (req, res) => {
    try {
        const novoFuncionario = new Funcionario(req.body);
        await novoFuncionario.save();
        res.redirect('/funcionario');
    } catch (err) {
        res.status(500).send(err);
    }
};