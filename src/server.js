//punto de entrada, arranca el servidor
const app = require('./app');// importa la aplicación Express ya configurada

const PORT = 3000;// puerto donde escucha el servidor
// levanta el servidor HTTP en el puerto 3000
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
