const pool = require('../config/db.js');

const DepositModel = {
  getBalance: async (userId) => {
    const [rows] = await pool.promise().query(
      'SELECT amount FROM users WHERE id = ? LIMIT 1',
      [userId]
    );
    return rows.length ? rows[0].amount : 0;
  },

  deposit: async (userId, amount) => {
    const conn = await pool.promise().getConnection();
    try {
      await conn.beginTransaction();

      await conn.query(
        'INSERT INTO transactions (user_id, amount, status) VALUES (?, ?, ?)',
        [userId, amount, 'Deposit']
      );

      await conn.query(
        'UPDATE users SET amount = amount + ? WHERE id = ?',
        [amount, userId]
      );

      await conn.commit();
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  },

  withdraw: async (userId, amount) => {
    const conn = await pool.promise().getConnection();
    try {
      await conn.beginTransaction();

      // ตรวจสอบยอดเงินก่อนถอน
      const [rows] = await conn.query('SELECT amount FROM users WHERE id = ? LIMIT 1', [userId]);
      if (rows.length === 0) throw new Error("User not found");
      if (rows[0].amount < amount) throw new Error("ยอดเงินไม่เพียงพอ");

      // เพิ่ม transaction
      await conn.query(
        'INSERT INTO transactions (user_id, amount, status) VALUES (?, ?, ?)',
        [userId, amount, 'Withdraw']
      );

      // อัปเดตยอดเงิน
      await conn.query(
        'UPDATE users SET amount = amount - ? WHERE id = ?',
        [amount, userId]
      );

      await conn.commit();
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  },
};

module.exports = DepositModel;
