// garantiza que la API funciona correctamente
const request = require('supertest');
const app = require('../src/app');

describe('Books API', () => {
  it('Debe crear un libro', async () => {
    const res = await request(app).post('/api/books').send({
      title: 'Clean Code',
      author: 'Robert C. Martin'
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Clean Code');
  });

  it('Debe obtener todos los libros', async () => {
    const res = await request(app).get('/api/books');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
