const dns = require('node:dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/producto')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

// GET para listar  todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
})

// GET para obtener un producto por su ID
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

// POST para crear un nuevo producto
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (!nombre || !descripcion || precio === undefined || precio === null || precio === '') {
            return res.status(400).json({
                mensaje: 'El nombre, la descripcion y el precio son obligatorios'
            })
        }

        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio
        })

        res.status(201).json(nuevoProducto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Datos del producto no validos' })
    }
})

// PUT para actualizar un producto
app.put('/productos/:id', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (!nombre || !descripcion || precio === undefined || precio === null || precio === '') {
            return res.status(400).json({
                mensaje: 'El nombre, la descripcion y el precio son obligatorios'
            })
        }

        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        )

        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(productoActualizado)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id o datos del producto no validos' })
    }
})

// DELETE para eliminar un producto
app.delete('/productos/:id', async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

// Conectar con MongoDB e iniciar el servidor
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB correctamente')

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch(error => {
        console.error('Error al conectar con MongoDB:', error.message)
    })
