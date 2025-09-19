
const mongoose = require('mongoose');

const clienteSchema = new mongoose.Schema({
    nome: String,
    sobrenome: String,
    cpf: String,
    dataNascimento: String,
    telefone: String,
    email: String,
    senha: String,
    foto: String
});

module.exports = mongoose.model('Cliente', clienteSchema);