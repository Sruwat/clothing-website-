const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products
router.get('/', async (req, res) => {
  const products = await Product.find().lean().limit(200);
  res.json(products);
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  const product = await Product.findOne({ id: req.params.id }).lean();
  if (!product) return res.status(404).json({ error: 'not found' });
  res.json(product);
});

// POST /api/products
router.post('/', async (req, res) => {
  const payload = req.body;
  const product = new Product(payload);
  await product.save();
  res.status(201).json(product);
});

// PUT /api/products/:id
router.put('/:id', async (req, res) => {
  const product = await Product.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
  res.json(product);
});

// DELETE /api/products/:id
router.delete('/:id', async (req, res) => {
  await Product.deleteOne({ id: req.params.id });
  res.json({ ok: true });
});

module.exports = router;
