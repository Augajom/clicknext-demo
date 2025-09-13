const express = require('express');
const router = express.Router();

//import
const TransactionModel = require('../models/transactionModel.js');

// ดึง userId
router.get('/', async (req, res) => {
  try {
    const userId = req.query.userId;
    if (!userId) return res.status(400).json({ message: 'userId required' });

    const transactions = await TransactionModel.getTransactions(userId);
    res.json({ transactions });
  } catch (err) {
    console.error('Get transactions error:', err);
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

// อัพเดตยอดเงิน (ตรวจจับการแก้ไขหรือลบใน model)
router.put('/:id', async (req, res) => {
  try {
    const txId = req.params.id;
    const { amount } = req.body;
    if (!amount) return res.status(400).json({ message: 'amount required' });

    const result = await TransactionModel.editTransaction(txId, amount);
    res.json({ message: 'Transaction updated', balance: result.newBalance });
  } catch (err) {
    console.error('Edit transaction error:', err);
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

// ลบรายการ (ตรวจจับการแก้ไขหรือลบใน model)
router.delete('/:id', async (req, res) => {
  try {
    const txId = req.params.id;

    const result = await TransactionModel.deleteTransaction(txId);
    res.json({ message: 'Transaction deleted', balance: result.newBalance });
  } catch (err) {
    console.error('Delete transaction error:', err);
    res.status(500).json({ message: err.message || 'Internal Server Error' });
  }
});

module.exports = router;
