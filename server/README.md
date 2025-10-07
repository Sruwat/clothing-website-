# Cloth Website - Backend

This is a simple Express + MongoDB scaffold for the Cloth Website frontend.

Setup

1. cd server
2. npm install
3. copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`
4. Run the seed: `npm run seed` (this will insert sample products and create an admin user `admin/admin123`)
5. Start dev server: `npm run dev`

API Endpoints

- GET /api/products - list products
- GET /api/products/:id - get product by id
- POST /api/auth/register - register user
- POST /api/auth/login - login user
- POST /api/admin/login - login admin (use admin/admin123 after seeding)

