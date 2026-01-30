# 📚 Book API

API REST para la gestión de libros, desarrollada con **Node.js**, **Express** y **SQLite**, documentada con **Swagger** y testeada con **Jest + Supertest**.

Este proyecto expone endpoints para crear, listar, actualizar y marcar libros como leídos/no leídos.
El flujo del proyecto empieza en server.js, que levanta el servidor y carga la app de Express.
En app.js se configuran los middlewares y se conectan las rutas.
Las rutas solo definen los endpoints y delegan la lógica a los controllers.
Los controllers contienen la lógica de negocio y se comunican con la base de datos a través de db.js, que maneja SQLite.
Esta separación permite un código limpio, escalable y fácil de mantener.


## 🚀 Tecnologías utilizadas

- **Node.js**
- **Express**
- **SQLite**
- **Swagger (OpenAPI 3.0)**
- **Jest & Supertest**
- **UUID**
- **Joi**

## 📂 Estructura del proyecto

```text
book-api/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── db.js
│   ├── books.routes.js
│   ├── books.controller.js
│   ├── books.validator.js
│   └── swagger.js
├── tests/
│   └── books.test.js
├── package.json
└── README.md
```

## ⚙️ Requisitos previos

- **Node.js** v18 o superior
- **npm** (incluido con Node.js)

Verificar instalación:
```bash
node -v
npm -v
```

## 📥 Instalación

Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd book-api
```

Instalar dependencias:
```bash
npm install
```

## ▶️ Ejecución del proyecto

Iniciar el servidor:
```bash
npm start
```
Salida esperada:
```text
Servidor en http://localhost:3000

La base de datos SQLite y la tabla `books` se crean automáticamente al iniciar la aplicación.


## 📖 Documentación Swagger

La API está documentada con Swagger y puede accederse desde:

http://localhost:3000/api/docs

Desde allí es posible probar todos los endpoints disponibles.


## 🔗 Endpoints principales

| Método | Endpoint | Descripción |
|------|--------|------------|
| GET | /api/books | Obtener todos los libros |
| GET | /api/books/:id | Obtener un libro por ID |
| POST | /api/books | Crear un nuevo libro |
| PUT | /api/books/:id | Actualizar un libro |
| PATCH | /api/books/:id/read | Marcar libro como leído/no leído |


## 🧪 Testing

Para ejecutar los tests automáticos:
```bash
npm test
```

Los tests validan:
- Creación de libros
- Listado de libros

## 🧠 Arquitectura

El proyecto sigue una **arquitectura en capas**:

- **Routes**: definición de endpoints HTTP
- **Controllers**: lógica de negocio
- **Database (SQLite)**: persistencia de datos

Esta separación mejora la mantenibilidad y escalabilidad del código.

## ✅ Características

- API RESTful
- Persistencia con SQLite
- IDs únicos con UUID
- Documentación interactiva con Swagger
- Tests automatizados

## 📌 Notas

- El proyecto no requiere configuración adicional para la base de datos.

## 👤 Autor

Desarrollado por **[AURA MOROSAN]**

