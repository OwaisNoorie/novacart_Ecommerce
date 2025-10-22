# NovaMart — Simple E‑Commerce (Node.js + MongoDB)

A clean, design-first e‑commerce starter. Frontend is plain HTML/CSS/JS; backend is Express + Mongoose (MongoDB).
Cart is client-side (localStorage). Orders are saved to MongoDB.

## ✨ Features
- Sleek, modern UI (dark/light theme toggle)
- Product grid with search and tag filters
- Cart drawer with quantity controls
- Simple checkout dialog; saves orders to MongoDB
- Seed script for demo products

## 🧩 Tech
HTML, CSS, JavaScript, Node.js (Express), MongoDB (Mongoose), ESM modules.

---

## 🚀 Run locally — step by step

1) **Install prerequisites**
- Node.js 18+
- MongoDB running locally (or Atlas connection string)

2) **Unzip and enter the folder**
```bash
unzip ecommerce-simple.zip
cd ecommerce-simple
```

3) **Install dependencies**
```bash
npm install
```

4) **Configure environment**
- Copy `.env.example` to `.env` and edit if needed:
```
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_simple
PORT=3000
```

5) **Seed sample products**
```bash
npm run seed
```

6) **Start the server**
```bash
npm run dev   # auto-restarts with nodemon
# or
npm start
```

7) **Open the app**
- Visit: http://localhost:3000

---

## 📁 Project structure
```
.
├─ public/               # Frontend (served statically)
│  ├─ index.html
│  ├─ styles.css
│  ├─ app.js
│  └─ img/
├─ routes/
│  └─ api.js             # /api/products, /api/orders
├─ models/
│  ├─ Product.js
│  └─ Order.js
├─ seed.js               # Inserts demo products
├─ server.js             # Express server
├─ package.json
└─ .env.example
```

## 🧪 API quick test
```bash
curl http://localhost:3000/api/products
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"customer":{"name":"Test","email":"t@t.com","address":"Nowhere"}, "items":[{"productId":"1","title":"X","price":1000,"qty":2,"image":"img/x.jpg"}], "total":2000}'
```

## 🔧 Customize
- Edit `public/styles.css` for branding (colors, radii).
- Add products by updating `seed.js` or creating via MongoDB shell.
- Extend backend with auth, stock, payments, etc.