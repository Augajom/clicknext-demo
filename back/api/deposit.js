const express = require('express');
const router = express.Router();

//import
const DepositModel = require('../models/depositModel');

// ดึงยอดเงิน
router.get('/balance', async (req, res) => {
  try {
    const userId = req.query.userId;
    if (!userId) return res.status(400).json({ message: "userId is required" });

    const balance = await DepositModel.getBalance(userId);
    res.json({ balance });
  } catch (err) {
    console.error("Error fetching balance:", err);
    res.status(500).json({ message: "Internal Server Error", error: err.message });
  }
});

// ฝาก
router.post('/deposit', async (req, res) => {
  try {
    const { userId, amount } = req.body;
    if (!userId || !amount) {
      return res.status(400).json({ message: "userId and amount are required" });
    }

    await DepositModel.deposit(userId, amount);

    // ดึง balance ล่าสุด
    const balance = await DepositModel.getBalance(userId);
    res.json({ message: "Deposit successful", balance });
  } catch (err) {
    console.error("Deposit error:", err);
    res.status(500).json({ message: "Internal Server Error", error: err.message });
  }
});

// ถอน
router.post('/withdraw', async (req, res) => {
  try {
    const { userId, amount } = req.body;
    if (!userId || !amount) return res.status(400).json({ message: "userId and amount are required" });

    await DepositModel.withdraw(userId, amount);

    // ดึง balance ล่าสุด
    const balance = await DepositModel.getBalance(userId);
    res.json({ message: "Withdraw successful", balance });
  } catch (err) {
    console.error("Withdraw error:", err);
    res.status(500).json({ message: err.message || "Internal Server Error" });
  }
});

module.exports = router;
