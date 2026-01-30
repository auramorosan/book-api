// configuración global de la api
const express = require('express'); // importa Express
const booksRoutes = require('./books.routes'); // importa las rutas de libros
const swaggerUi = require('swagger-ui-express'); // importa Swagger UI y la especificación OpenAPI
const swaggerSpec = require('./swagger');

const app = express(); // express() crea la app
app.use(express.json()); // permite leer JSON del body

app.use('/api/books', booksRoutes); // todas las rutas de libros quedan bajo /api/books
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec)); // expone la documentación Swagger en /api/docs

// Ruta raíz opcional para comprobar la api
app.get('/', (req, res) => {
  res.json({ message: 'Bienvenido a la Books API' });
});
// middleware final para rutas inexistentes (404)
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

module.exports = app;
