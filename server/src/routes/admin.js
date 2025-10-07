const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// GET admin list
router.get('/admins', async (req, res) => {
  const list = await Admin.find().lean();
  res.json(list);
});

// POST /api/admin/login (demo)
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });
  if (!admin) return res.status(401).json({ error: 'invalid' });
  const match = await bcrypt.compare(password, admin.passwordHash || '');
  if (!match) return res.status(401).json({ error: 'invalid' });
  const token = jwt.sign({ id: admin._id, username: admin.username }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
  res.json({ token });
});

module.exports = router;
