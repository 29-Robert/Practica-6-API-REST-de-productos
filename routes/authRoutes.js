const express = require('express')
const router = express.Router()

const {
    registrarUsuario,
    iniciarSesion
} = require('../controllers/authController')

// Registrar un usuario
router.post('/registro', registrarUsuario)

// Iniciar sesion
router.post('/login', iniciarSesion)

module.exports = router
