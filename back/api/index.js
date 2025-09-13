const express = require('express');
const router = express.Router();

//import
const User = require('../models/userModel');

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email และ Password ต้องกรอก' });

  try {
    const user = await User.findByUsername(email);
    if (!user) return res.status(401).json({ message: 'ไม่พบผู้ใช้งาน' });

    if (user.password !== password) {
      return res.status(401).json({ message: 'รหัสผ่านไม่ถูกต้อง' });
    }

    res.json({
      message: 'Login สำเร็จ',
      user: {
        id: user.id,
        email: user.email,
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;