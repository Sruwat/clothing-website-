const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { id, name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const u = new User({ id, name, email, passwordHash: hash });
  await u.save();
  res.json({ ok: true });
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: 'invalid' });
  const match = await bcrypt.compare(password, user.passwordHash || '');
  if (!match) return res.status(401).json({ error: 'invalid' });
  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
  res.json({ token });
});

module.exports = router;
