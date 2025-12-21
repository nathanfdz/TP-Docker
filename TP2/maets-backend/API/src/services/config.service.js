const pool = require('../db/mariadb');

async function getUsers() {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM users');
    return rows;
  } finally {
    if (conn) conn.release();
  }
}

module.exports = { getUsers };
