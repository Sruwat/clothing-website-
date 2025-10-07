require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Admin = require('./models/Admin');
const bcrypt = require('bcryptjs');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cloth-website';

async function run() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected for seed');

  // Clear products
  await Product.deleteMany({});

  // Import sampleProducts from local JSON seed
  const sampleProducts = require('../data/products.json');
  const docs = sampleProducts.map(p => ({ ...p }));
  await Product.insertMany(docs);
  console.log('Inserted products:', docs.length);

  // Create default admin
  const existing = await Admin.findOne({ username: 'admin' });
  if (!existing) {
    const hash = await bcrypt.hash('admin123', 10);
    await Admin.create({ username: 'admin', passwordHash: hash });
    console.log('Created admin admin/admin123');
  }

  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
