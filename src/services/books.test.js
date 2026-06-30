const booksService = require('./booksService');
const pool = require('../db');

afterAll(async () => {
  await pool.end();
});

describe('booksService', () => {
  let createdId;

  test('getAllBooks returns paginated data', async () => {
    const result = await booksService.getAllBooks(1, 10);
    expect(result).toHaveProperty('data');
    expect(result).toHaveProperty('total');
    expect(Array.isArray(result.data)).toBe(true);
  });

  test('createBook creates a new book', async () => {
    const book = await booksService.createBook({
      title: 'Test Book',
      author: 'Test Author',
      year: 2024,
      stock: 5,
    });
    expect(book).toHaveProperty('id');
    expect(book.title).toBe('Test Book');
    createdId = book.id;
  });

  test('getBookById returns correct book', async () => {
    const book = await booksService.getBookById(createdId);
    expect(book).toHaveProperty('id', createdId);
  });

  test('updateBook updates fields', async () => {
    const updated = await booksService.updateBook(createdId, { stock: 99 });
    expect(updated.stock).toBe(99);
  });

  test('deleteBook removes the book', async () => {
    await booksService.deleteBook(createdId);
    const book = await booksService.getBookById(createdId);
    expect(book).toBeUndefined();
  });
});