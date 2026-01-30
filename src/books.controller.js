// logica
const db = require('./db'); // la conexión SQLite
const { v4: uuidv4 } = require('uuid'); // uuidv4: genera IDs únicos

// Listar todos los libros
const getAll = (req, res) => {
  const books = db.prepare('SELECT * FROM books').all(); // devuleve un array
  res.json(books);
};

// Obtener libro por ID
const getById = (req, res) => {
  const { id } = req.params; // lee el id desde la URL
  const book = db.prepare('SELECT * FROM books WHERE id = ?').get(id); // devuelve un solo registro
  if (!book) return res.status(404).json({ message: 'Libro no encontrado' }); // maneja error 404
  res.json(book);
};

// Crear un libro 
const createBook = (req, res) => {
  const { title, author, isRead = false } = req.body; // lee datos del body, isRead tiene valor por defecto
  if (!title || !author) return res.status(400).json({ message: 'Título y autor requeridos' }); // validación básica

  const id = uuidv4(); // genera ID
  const createdAt = new Date().toISOString(); // genera fecha
  db.prepare('INSERT INTO books (id, title, author, isRead, createdAt) VALUES (?, ?, ?, ?, ?)')
    .run(id, title, author, isRead ? 1 : 0, createdAt);

  const book = db.prepare('SELECT * FROM books WHERE id = ?').get(id);
  res.status(201).json(book);// devuelve el libro creado
};

// Actualizar libro, mantiene valores anteriores si no se envian
const updateBook = (req, res) => {
  const { id } = req.params;
  const { title, author, isRead } = req.body;

  const book = db.prepare('SELECT * FROM books WHERE id = ?').get(id);
  if (!book) return res.status(404).json({ message: 'Libro no encontrado' });

  db.prepare('UPDATE books SET title = ?, author = ?, isRead = ? WHERE id = ?')
    .run(title || book.title, author || book.author, isRead !== undefined ? isRead : book.isRead, id);

  const updated = db.prepare('SELECT * FROM books WHERE id = ?').get(id);
  res.json(updated); //devuelve el libro actualizado
};

// Marcar leído/no leído
const toggleRead = (req, res) => {
  const { id } = req.params;
  const book = db.prepare('SELECT * FROM books WHERE id = ?').get(id);
  if (!book) return res.status(404).json({ message: 'Libro no encontrado' });

  db.prepare('UPDATE books SET isRead = ? WHERE id = ?').run(book.isRead ? 0 : 1, id);
  const updated = db.prepare('SELECT * FROM books WHERE id = ?').get(id);
  res.json(updated);
};

// Exportar como objeto
module.exports = {
  getAll,
  getById,
  createBook,
  updateBook,
  toggleRead
};
