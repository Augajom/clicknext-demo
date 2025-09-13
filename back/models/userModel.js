const pool = require('../config/db');

const User = {
  // ตรวจสอบ username + password
  login: async (username, password) => {
    try {
      const [rows] = await pool.promise().query(
        'SELECT * FROM users WHERE email = ? AND password = ? LIMIT 1',
        [username, password]
      );

      if (rows.length === 0) return null;
      return rows[0];
    } catch (err) {
      console.error(err);
      throw err;
    }
  },

  // ตรวจสอบ username
  findByUsername: async (username) => {
    try {
      const [rows] = await pool.promise().query(
        'SELECT * FROM users WHERE email = ? LIMIT 1',
        [username]
      );
      return rows[0] || null;
    } catch (err) {
      console.error(err);
      throw err;
    }
  }
};

module.exports = User;
