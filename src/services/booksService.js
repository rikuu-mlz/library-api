const pool = require('../db');

const getAllBooks = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const result = await pool.query(
    'SELECT * FROM books ORDER BY id LIMIT $1 OFFSET $2',
    [limit, offset]
  );
  const countResult = await pool.query('SELECT COUNT(*) FROM books');
  return {
    data: result.rows,
    total: parseInt(countResult.rows[0].count),
    page,
    limit,
  };
};

const getBookById = async (id) => {
  const result = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
  return result.rows[0];
};

const createBook = async ({ title, author, year, stock }) => {
  const result = await pool.query(
    'INSERT INTO books (title, author, year, stock) VALUES ($1, $2, $3, $4) RETURNING *',
    [title, author, year, stock]
  );
  return result.rows[0];
};

const updateBook = async (id, fields) => {
  const keys = Object.keys(fields);
  const values = Object.values(fields);
  const setClause = keys.map((k, i) => `${k} = $${i + 1}`).join(', ');
  const result = await pool.query(
    `UPDATE books SET ${setClause} WHERE id = $${keys.length + 1} RETURNING *`,
    [...values, id]
  );
  return result.rows[0];
};

const deleteBook = async (id) => {
  await pool.query('DELETE FROM books WHERE id = $1', [id]);
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };