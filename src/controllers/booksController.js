const booksService = require('../services/booksService');

const getAllBooks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const result = await booksService.getAllBooks(page, limit);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await booksService.getBookById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createBook = async (req, res) => {
  try {
    const { title, author, year, stock } = req.body;
    if (!title || !author || !year || stock === undefined) {
      return res.status(422).json({ error: 'title, author, year, and stock are required' });
    }
    const book = await booksService.createBook({ title, author, year, stock });
    res.status(201).location(`/v1/books/${book.id}`).json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const fields = req.body;
    if (Object.keys(fields).length === 0) {
      return res.status(422).json({ error: 'No fields provided' });
    }
    const book = await booksService.updateBook(req.params.id, fields);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    const book = await booksService.getBookById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    await booksService.deleteBook(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };