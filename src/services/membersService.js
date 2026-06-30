const pool = require('../db');

const getAllMembers = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const result = await pool.query(
    'SELECT * FROM members ORDER BY id LIMIT $1 OFFSET $2',
    [limit, offset]
  );
  const countResult = await pool.query('SELECT COUNT(*) FROM members');
  return {
    data: result.rows,
    total: parseInt(countResult.rows[0].count),
    page,
    limit,
  };
};

module.exports = { getAllMembers };