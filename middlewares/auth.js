const jwt = require('jsonwebtoken')

// Verificar el token JWT de la peticion
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // Comprobar que exista el encabezado y tenga el formato Bearer
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Token de autenticacion requerido'
        })
    }

    // Extraer el token del encabezado
    const token = encabezado.split(' ')[1]

    if (!token) {
        return res.status(401).json({
            mensaje: 'Token de autenticacion requerido'
        })
    }

    try {
        // Verificar que el token sea valido
        const datosUsuario = jwt.verify(token, process.env.JWT_SECRET)

        // Guardar los datos del usuario en la peticion
        req.usuario = datosUsuario

        next()
    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token invalido o expirado'
        })
    }
}

module.exports = verificarToken
