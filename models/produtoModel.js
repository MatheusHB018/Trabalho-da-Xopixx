const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema({
    nome: String,
    fabricante: String,
    descricao: String,
    valor: String,
    quantidade: String,
    foto: String
});

module.exports = mongoose.model('Produto', produtoSchema);