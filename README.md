# API REST de productos — Prácticas 6, 7 y 8

El proyecto fue hecho con Node.js y Express, conectado a MongoDB mediante Mongoose, incluye operaciones CRUD, arquitectura MVC y autenticación de usuarios mediante JWT.

## Tecnologías usadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv
- bcryptjs
- jsonwebtoken

## Cómo ejecutar el proyecto

Clonar el repositorio e instalar las dependencias:

```bash
npm install
```

Configurar las variables de entorno en un archivo `.env` en la raíz del proyecto:

```env
MONGODB_URI=tu_cadena_de_conexion
PORT=3000
JWT_SECRET=tu_clave_secreta
```

Iniciar el servidor:

```bash
npm start
```

Para iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

El servidor estará disponible en:

`http://localhost:3000`

## Arquitectura del proyecto

El proyecto utiliza el patrón MVC para organizar el código por responsabilidades.

```text
├── controllers/
│   ├── authController.js
│   └── productoController.js
├── middlewares/
│   └── auth.js
├── models/
│   ├── Producto.js
│   └── Usuario.js
├── routes/
│   ├── authRoutes.js
│   └── productoRoutes.js
├── app.js
└── package.json
```

## Endpoints

### Autenticación

| Método | Ruta | Acceso | Acción |
|---|---|---|---|
| POST | /auth/registro | Público | Registrar un usuario |
| POST | /auth/login | Público | Iniciar sesión y recibir un token JWT |

### Productos

| Método | Ruta | Acceso | Acción |
|---|---|---|---|
| GET | /productos | Público | Listar todos los productos |
| GET | /productos/:id | Público | Obtener un producto por ID |
| POST | /productos | Protegido | Crear un producto |
| PUT | /productos/:id | Protegido | Actualizar un producto |
| DELETE | /productos/:id | Protegido | Eliminar un producto |

## Autenticación

Las operaciones de creación, actualización y eliminación de productos requieren un token JWT que sea válido.

Después de iniciar sesión, se debe enviar el token mediante el encabezado:

```text
Authorization: Bearer EL_TOKEN
```

Los tokens tienen una duración de una hora.

Las contraseñas de los usuarios se almacenan mediante hashes de bcryptjs y no se devuelven en las respuestas de la API.

## Pruebas

La API puede probarse utilizando Postman o Thunder Client dentro de VSC.

Las pruebas incluyen el registro de usuarios, inicio de sesión, validación de credenciales, consulta de productos y operaciones CRUD con y sin autenticación.

## Seguridad

- Las variables de entorno se almacenan en `.env`.
- El archivo `.env` no debe subirse al repositorio.
- La carpeta `node_modules` está excluida mediante `.gitignore`.
- Las rutas que modifican productos requieren autenticación mediante JWT.