# CommerceWave

CommerceWave is a complete full-stack ecommerce application with a React + Tailwind CSS storefront, Node.js/Express API, MongoDB persistence, JWT authentication, checkout, product reviews, wishlist, recommendations, coupons, and an admin panel.

## Features

### Customer storefront
- Modern responsive homepage with banners, featured products, category cards, and smooth transitions
- Product listing with search, category, price, rating, sort, and pagination controls
- Product detail pages with image gallery, specs, ratings, reviews, wishlist, add-to-cart, and recommendations
- Persistent cart with quantity updates and item removal
- Checkout with shipping information, dummy payment flow, Stripe payment-intent support, and coupon support
- JWT login/signup/logout and profile order history
- Wishlist saved in local storage and supported by the API
- Loading, error, and empty states throughout the UI

### Admin panel
- Dashboard summary for sales, users, products, orders, and open orders
- Backend endpoints to add, edit, and delete products
- User management endpoints
- Order management and status update endpoints

## Tech stack

- Frontend: React, Vite, Tailwind CSS, Lucide icons
- Backend: Node.js, Express, MongoDB/Mongoose, JWT, bcrypt, Stripe SDK
- Database: MongoDB
- Auth: JWT bearer tokens
- Payments: dummy payment by default; Stripe payment intents when configured

## Project structure

```text
.
├── backend
│   ├── scripts/seed.js
│   └── src
│       ├── config
│       ├── controllers
│       ├── data
│       ├── middleware
│       ├── models
│       ├── routes
│       └── server.js
├── frontend
│   └── src
│       ├── components
│       ├── data
│       ├── pages
│       ├── state
│       └── utils
└── docker-compose.yml
```

## Local development

### Prerequisites

- Node.js 20.19+ (or 22.13+)
- npm 10+
- MongoDB locally, MongoDB Atlas, or Docker

### Setup

```bash
npm install
npm run install:all
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Start MongoDB with Docker:

```bash
docker compose up -d
```

Seed demo products, users, reviews, and coupon:

```bash
npm run seed
```

Run both apps:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health check: http://localhost:5000/api/health

### Demo accounts

After seeding:

- Admin: `admin@commercewave.test` / `Password123!`
- Customer: `customer@commercewave.test` / `Password123!`

The frontend also includes a local demo fallback so the UI remains browsable when the API is not running.

## Environment variables

### Backend

Copy `backend/.env.example` to `backend/.env`.

| Variable | Description |
| --- | --- |
| `NODE_ENV` | `development` or `production` |
| `PORT` | API port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random JWT signing secret |
| `JWT_EXPIRES_IN` | Token lifetime |
| `CLIENT_URL` | Frontend origin for CORS |
| `STRIPE_SECRET_KEY` | Optional Stripe secret key |
| `DEMO_PAYMENT_ENABLED` | Enables dummy payment when true |

### Frontend

Copy `frontend/.env.example` to `frontend/.env`.

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Backend API base URL |

## Useful scripts

```bash
npm run dev          # backend + frontend concurrently
npm run lint         # lint backend and frontend
npm run build        # build frontend
npm run seed         # seed MongoDB demo data
```

You can also run each app separately:

```bash
npm run dev --prefix backend
npm run dev --prefix frontend
```

## API overview

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `PUT /api/auth/profile`

### Products
- `GET /api/products`
- `GET /api/products/featured`
- `GET /api/products/:id`
- `GET /api/products/:id/recommendations`
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)
- `POST /api/products/:id/reviews`
- `POST /api/products/:id/wishlist`

### Orders
- `POST /api/orders`
- `GET /api/orders/mine`
- `GET /api/orders/admin` (admin)
- `GET /api/orders/dashboard` (admin)
- `GET /api/orders/:id`
- `POST /api/orders/:id/pay`
- `PUT /api/orders/:id/status` (admin)

### Admin
- `GET /api/admin/users`
- `PUT /api/admin/users/:id`
- `DELETE /api/admin/users/:id`

## Deployment

### Frontend

Deploy `frontend` to Vercel, Netlify, Cloudflare Pages, or any static host.

```bash
cd frontend
npm install
npm run build
```

Publish the `frontend/dist` directory. Set:

```text
VITE_API_URL=https://your-api-domain.com/api
```

### Backend

Deploy `backend` to Render, Railway, Fly.io, Heroku, or a container platform.

```bash
cd backend
npm install --omit=dev
npm start
```

Set production environment variables:

```text
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=<long-random-secret>
CLIENT_URL=https://your-frontend-domain.com
STRIPE_SECRET_KEY=sk_live_or_test_key
DEMO_PAYMENT_ENABLED=false
```

### MongoDB

Use MongoDB Atlas for production. Create a database user scoped to the app database, allow your deployment provider IPs, and set `MONGO_URI`.

### Stripe

If using Stripe instead of dummy payments:

1. Create a Stripe account.
2. Add `STRIPE_SECRET_KEY` to the backend environment.
3. Set `DEMO_PAYMENT_ENABLED=false`.
4. Extend the frontend checkout with Stripe Elements using the returned payment intent client secret.

## Production notes

- Use a strong `JWT_SECRET`; the API refuses to start in production with the default secret.
- Restrict CORS with `CLIENT_URL`.
- Keep `.env` files out of git.
- Run `npm audit` and dependency updates regularly.
- Add a transactional email provider for order confirmations when moving beyond demo mode.
