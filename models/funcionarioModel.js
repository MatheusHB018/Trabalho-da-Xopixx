const mongoose = require('mongoose');

const funcionarioSchema = new mongoose.Schema({
    nome: String,
    sobrenome: String,
    cpf: String,
    dataNascimento: String,
    telefone: String,
    cargo: String,
    salario: String,
    email: String,
    senha: String,
    foto: String
});

module.exports = mongoose.model('Funcionario', funcionarioSchema);