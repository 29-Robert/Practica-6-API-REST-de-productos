const Usuario = require('../models/Usuario')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Registrar un nuevo usuario
const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        if (!nombre || !email || !password) {
            return res.status(400).json({
                mensaje: 'El nombre, el email y la contraseña son obligatorios'
            })
        }

        if (typeof nombre !== 'string' || typeof email !== 'string' || typeof password !== 'string' || !nombre.trim() || !email.trim()) {
            return res.status(400).json({
                mensaje: 'Los datos proporcionados no son validos'
            })
        }

        const emailNormalizado = email.trim().toLowerCase()

        const usuarioExistente = await Usuario.findOne({ email: emailNormalizado })

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'El email ya esta registrado'
            })
        }

        const passwordEncriptada = await bcrypt.hash(password, 10)

        const nuevoUsuario = await Usuario.create({
            nombre,
            email: emailNormalizado,
            password: passwordEncriptada
        })

        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email
            }
        })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'El email ya esta registrado'
            })
        }

        console.error('Error al registrar usuario:', error.message)

        res.status(500).json({
            mensaje: 'Error al registrar el usuario'
        })
    }
}

// Iniciar sesion y generar token JWT
const iniciarSesion = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                mensaje: 'El email y la contraseña son obligatorios'
            })
        }

        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({
                mensaje: 'Los datos proporcionados no son validos'
            })
        }

        const usuario = await Usuario.findOne({
            email: email.trim().toLowerCase()
        }).select('+password')

        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        const passwordCorrecta = await bcrypt.compare(
            password,
            usuario.password
        )

        if (!passwordCorrecta) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                mensaje: 'Error de configuracion del servidor'
            })
        }

        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        console.error('Error al iniciar sesion:', error.message)

        res.status(500).json({
            mensaje: 'Error al iniciar sesion'
        })
    }
}

module.exports = {
    registrarUsuario,
    iniciarSesion
}
