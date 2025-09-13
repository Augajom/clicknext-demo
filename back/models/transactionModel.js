const pool = require('../config/db.js');

const TransactionModel = {
  // ดึงประวัติ transaction ของ user
  getTransactions: async (userId) => {
    const [rows] = await pool.promise().query(
      'SELECT id, user_id, amount, status, datetime FROM transactions WHERE user_id = ? ORDER BY datetime DESC',
      [userId]
    );
    return rows;
  },

  // แก้ไข transaction
  editTransaction: async (txId, newAmount) => {
    const conn = await pool.promise().getConnection();
    try {
      await conn.beginTransaction();

      // ดึง transaction เดิม
      const [rows] = await conn.query('SELECT * FROM transactions WHERE id = ? LIMIT 1', [txId]);
      if (rows.length === 0) throw new Error('Transaction not found');
      const tx = rows[0];

      // ดึง balance ปัจจุบัน
      const [userRows] = await conn.query('SELECT amount FROM users WHERE id = ? LIMIT 1', [tx.user_id]);
      if (userRows.length === 0) throw new Error('User not found');

      let newBalance = userRows[0].amount;

      // ปรับ balance ก่อน update
      if (tx.status === 'Deposit') {
        newBalance = newBalance - tx.amount + newAmount;
      } else if (tx.status === 'Withdraw') {
        newBalance = newBalance + tx.amount - newAmount;
        if (newBalance < 0) throw new Error('ยอดเงินไม่เพียงพอ');
      }

      // update transaction
      await conn.query('UPDATE transactions SET amount = ? WHERE id = ?', [newAmount, txId]);

      // update user balance
      await conn.query('UPDATE users SET amount = ? WHERE id = ?', [newBalance, tx.user_id]);

      await conn.commit();
      return { newBalance };
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  },

  // ลบ transaction
  deleteTransaction: async (txId) => {
    const conn = await pool.promise().getConnection();
    try {
      await conn.beginTransaction();

      // ดึง transaction เดิม
      const [rows] = await conn.query('SELECT * FROM transactions WHERE id = ? LIMIT 1', [txId]);
      if (rows.length === 0) throw new Error('Transaction not found');
      const tx = rows[0];

      // ดึง balance ปัจจุบัน
      const [userRows] = await conn.query('SELECT amount FROM users WHERE id = ? LIMIT 1', [tx.user_id]);
      if (userRows.length === 0) throw new Error('User not found');

      let currentBalance = parseFloat(userRows[0].amount);
        let txAmount = parseFloat(tx.amount);
        let newBalance = currentBalance;

      // ปรับ balance ก่อน delete
      if (tx.status === 'Deposit') {
        newBalance -= txAmount;
        if (newBalance < 0) throw new Error('ยอดเงินไม่เพียงพอ');
        } else if (tx.status === 'Withdraw') {
        newBalance += txAmount;
        }

      // delete transaction
      await conn.query('DELETE FROM transactions WHERE id = ?', [txId]);

      // update user balance
      await conn.query('UPDATE users SET amount = ? WHERE id = ?', [newBalance, tx.user_id]);

      await conn.commit();
      return { newBalance };
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  }
};

module.exports = TransactionModel;
