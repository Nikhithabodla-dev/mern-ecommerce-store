# NOVA — Full Stack E-commerce Website (MERN)

A complete, runnable e-commerce site built with **MongoDB, Express, React (Vite), and Node.js** — inspired by the "Forever" project structure from the GreatStack MERN tutorial. It includes:

- Customer storefront: home page, product catalog with filters/sort, product detail page, cart, checkout (Cash on Delivery), login/register, order history
- Admin dashboard (at `/admin`): add products with image upload, view/remove products, view all orders, update order status
- REST API with JWT auth for customers and a separate admin login

> Note: This was generated as a fresh, from-scratch implementation — it does not contain code copied from the video. Payment gateways (Stripe/Razorpay) are stubbed out as Cash on Delivery only; the checkout page has a comment showing where to plug them in later.

## 1. Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- A MongoDB database — either:
  - **Local**: install MongoDB Community Server and run it (`mongodb://127.0.0.1:27017`), or
  - **Free cloud option**: create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and copy its connection string

## 2. Project structure

```
ecommerce-project/
├── backend/     # Express API + MongoDB models
└── frontend/    # React storefront + admin dashboard (Vite)
```

## 3. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and set:

```
MONGODB_URI=mongodb://127.0.0.1:27017/nova-ecommerce
JWT_SECRET=any_long_random_string
ADMIN_EMAIL=admin@nova.com
ADMIN_PASSWORD=admin123
PORT=4000
```

Seed some demo products (optional but recommended so the store isn't empty):

```bash
npm run seed
```

Start the API server:

```bash
npm run dev
```

You should see `🚀 Server started on http://localhost:4000` and `✅ Database connected`.

## 4. Frontend setup

Open a **second terminal**:

```bash
cd frontend
npm install
cp .env.example .env
```

`.env` should contain:

```
VITE_BACKEND_URL=http://localhost:4000
```

Start the dev server:

```bash
npm run dev
```

Visit **http://localhost:5173** for the storefront.

## 5. Using the admin dashboard

Go to **http://localhost:5173/admin** and log in with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you set in the backend `.env` (defaults: `admin@nova.com` / `admin123`). From there you can:

- **Add product** — upload an image and set name, price, category, sizes
- **Products** — view and remove existing products
- **Orders** — view all customer orders and update their status

## 6. Running in VS Code

1. Open the `ecommerce-project` folder in VS Code.
2. Open two integrated terminals (`` Ctrl+` ``): one for `backend`, one for `frontend`.
3. Run `npm install` then `npm run dev` in each, as above.
4. Recommended extension: **ES7+ React/Redux/React-Native snippets** and **Tailwind CSS IntelliSense**.

## 7. Common issues

- **"Could not reach the server"** in the browser → make sure the backend is running on port 4000 and `VITE_BACKEND_URL` matches it.
- **MongoDB connection error** → double check `MONGODB_URI`; for Atlas, make sure your current IP is allow-listed under Network Access.
- **Product images broken in admin-added products** → uploaded images are served from `backend/uploads`; make sure the backend is running when viewing them.
- **CORS errors** → the backend already has `cors()` enabled for all origins; restart the backend after any `.env` changes.

## 8. Where to go from here

- Add Stripe or Razorpay in `backend/routes/orderRoute.js` and `frontend/src/pages/Checkout.jsx`
- Add product reviews, wishlists, or discount codes
- Swap local `uploads/` storage for Cloudinary/S3 before deploying
- Deploy backend to Render/Railway and frontend to Vercel/Netlify
