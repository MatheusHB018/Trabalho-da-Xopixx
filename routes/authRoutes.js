const express = require('express');
const router = express.Router();
const path = require('path');
const authController = require('../controllers/authController');

router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/home.html'));
});

router.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/login.html'));
});

router.post('/login', authController.login);

router.get('/recuperar-senha', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/recuperar-senha.html'));
});

router.post('/recuperar-senha', authController.recuperarSenha);

module.exports = router;