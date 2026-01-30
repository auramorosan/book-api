// lee comentarios Swagger desde las rutas
// accesible en /api/docs
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Books API', version: '1.0.0' }
  },
  apis: ['./src/*.routes.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;  // exporta el objeto, no la función
