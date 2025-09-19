const Cliente = require('../models/clienteModel');

exports.login = async (req, res) => {
    const { inputEmailLog, inputSenhaLog } = req.body;
    try {
        const cliente = await Cliente.findOne({ email: inputEmailLog, senha: inputSenhaLog });
        if (cliente) {
            res.redirect('/'); // Redireciona para a home
        } else {
            res.send('Login ou senha incorretos.');
        }
    } catch (err) {
        res.status(500).send(err);
    }
};

exports.recuperarSenha = (req, res) => {
    // Lógica para recuperação de senha (pode ser implementada posteriormente)
    res.send('Página de recuperação de senha em desenvolvimento.');
};
