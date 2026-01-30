// mapear rutas HTTP → controladores
const express = require('express');
const router = express.Router(); // se crea un router independiente
const controller = require('./books.controller'); // se importa el controlador

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Obtener todos los libros
 *     parameters:
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Filtrar por título
 *       - in: query
 *         name: author
 *         schema:
 *           type: string
 *         description: Filtrar por autor
 *     responses:
 *       200:
 *         description: Lista de libros
 */
router.get('/', controller.getAll); // llama a getAll para devolver todos los libros

/**
 * @swagger
 * /api/books/{id}:
 *   get:
 *     summary: Obtener un libro por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del libro
 *     responses:
 *       200:
 *         description: Libro encontrado
 *       404:
 *         description: Libro no encontrado
 */
router.get('/:id', controller.getById); // :id es un parámetro dinámico

/**
 * @swagger
 * /api/books:
 *   post:
 *     summary: Crear un nuevo libro
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               isRead:
 *                 type: boolean
 *             required:
 *               - title
 *               - author
 *     responses:
 *       201:
 *         description: Libro creado
 *       400:
 *         description: Datos inválidos
 */
router.post('/', controller.createBook); // crea un libro nuevo

/**
 * @swagger
 * /api/books/{id}:
 *   put:
 *     summary: Actualizar un libro existente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del libro
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               isRead:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Libro actualizado
 *       404:
 *         description: Libro no encontrado
 */
router.put('/:id', controller.updateBook); // actualiza un libro completo

/**
 * @swagger
 * /api/books/{id}/read:
 *   patch:
 *     summary: Marcar un libro como leído/no leído
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del libro
 *     responses:
 *       200:
 *         description: Estado de lectura actualizado
 *       404:
 *         description: Libro no encontrado
 */
router.patch('/:id/read', controller.toggleRead); // cambia solo el estado de lectura

module.exports = router;
