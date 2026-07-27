# The Online Eatery — Full-Stack Food Ordering & Management System

A full-stack food ordering platform built as a capstone project at PORA Tech Academy. Customers can browse a categorized menu, place orders, and track delivery status in real time. Admins can manage categories, menu items, and update order statuses through a dedicated admin panel.

---

## Live Links

- Frontend (live app): https://pora-eatery-app-frontend.vercel.app
- Backend (API base URL):https://pora-eateryapp.onrender.com
- API Documentation: https://emmanuelrimamnyang-4114578.postman.co/workspace/PoraTech~af455dfa-abfb-42fb-8831-7ab3b4b69764/request/56386286-1f61b67f-b3ad-4e4d-90f1-c20d2649d932?action=share&creator=56386286
- Frontend repository: https://github.com/Rimamnyang/Pora-EateryApp-Frontend.git
- Backend repository: https://github.com/Rimamnyang/Pora-EateryApp.git

---

## Tech Stack

**Backend**
- Node.js + Express.js
- MongoDB Atlas + Mongoose
- JWT authentication (jsonwebtoken)
- bcryptjs for password hashing
- express-validator for input validation
- Multer + Cloudinary for menu image uploads
- helmet, cors, morgan for security and logging

**Frontend**
- React 18 + Vite
- React Router v6
- Axios
- Tailwind CSS
- React Hook Form

**Deployment**
- Backend: Render
- Frontend: Vercel
- Database: MongoDB Atlas

---

## Setup Instructions (Run Locally)

### Backend
```bash
git clone [YOUR_GITHUB_BACKEND_REPO_LINK]
cd eatery-backend
npm install
cp .env.example .env   # then fill in your own values, see table below
npm run dev
npm run seed:admin     # creates your first admin account
```
Backend runs on `http://localhost:5000`.

### Frontend
```bash
git clone [YOUR_GITHUB_FRONTEND_REPO_LINK]
cd eatery-frontend
npm install
cp .env.example .env   # set VITE_API_URL to http://localhost:5000/api for local dev
npm run dev
```
Frontend runs on `http://localhost:5173`.

---

## Environment Variables

**Backend (`.env`)**

| Variable | Description |
|---|---|
| `PORT` | Port the server listens on |
| `NODE_ENV` | `development` or `production` |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign JWTs |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d` |
| `CLIENT_ORIGIN` | Allowed CORS origin(s), comma-separated |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account identifier |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `ADMIN_SEED_NAME` | Used only by `npm run seed:admin` |
| `ADMIN_SEED_EMAIL` | Used only by `npm run seed:admin` |
| `ADMIN_SEED_PASSWORD` | Used only by `npm run seed:admin` |

**Frontend (`.env`)**

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API, including `/api` |

*(Values are never committed — see `.env.example` in each repo for the template.)*

---

## API Endpoints Summary

All protected routes require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | Public | Register a new customer |
| POST | `/api/auth/login` | Public | Log in, returns JWT |
| GET | `/api/users/profile` | Private | Get own profile |
| PUT | `/api/users/profile` | Private | Update own profile |
| GET | `/api/categories` | Public | List all categories |
| POST | `/api/categories` | Admin | Create a category |
| PUT | `/api/categories/:id` | Admin | Update a category |
| DELETE | `/api/categories/:id` | Admin | Delete a category (blocked if in use) |
| GET | `/api/menu` | Public | List menu items (supports `?search`, `?category`, `?minPrice`, `?maxPrice`) |
| GET | `/api/menu/:id` | Public | Get one menu item |
| POST | `/api/menu` | Admin | Create menu item (multipart/form-data with image file) |
| PUT | `/api/menu/:id` | Admin | Update menu item |
| DELETE | `/api/menu/:id` | Admin | Delete menu item |
| POST | `/api/orders` | Private | Place an order |
| GET | `/api/orders/my-orders` | Private | Own order history |
| GET | `/api/orders` | Admin | All orders |
| GET | `/api/orders/:id` | Private/Admin | Single order (owner or admin) |
| PATCH | `/api/orders/:id/status` | Admin | Update order status |

Full request/response examples: see the Postman collection linked above.

---

## Screenshots

*(Add screenshots to a `/screenshots` folder in the repo and reference them below)*

| Page | Screenshot |
|---|---|
| Home | `![Home](./screenshots/home.png)` |
| Menu (with category tabs) | `![Menu](./screenshots/menu.png)` |
| Meal Details | `![Meal Details](./screenshots/meal-details.png)` |
| Cart | `![Cart](./screenshots/cart.png)` |
| Checkout | `![Checkout](./screenshots/checkout.png)` |
| My Orders (status tracking) | `![My Orders](./screenshots/my-orders.png)` |
| Admin Dashboard | `![Admin Dashboard](./screenshots/admin-dashboard.png)` |
| Admin — Manage Menu | `![Admin Menu](./screenshots/admin-menu.png)` |
| Admin — Manage Orders | `![Admin Orders](./screenshots/admin-orders.png)` |

---

## Known Limitations

- [ ] *(Fill in honestly — e.g. "No payment gateway integration; checkout confirms the order but does not process real payment." or "No pagination on the admin order list yet.")*
- [ ] *(Add any other incomplete features here — the handbook values honesty here over silence)*

---

## Admin Test Login

*(Do not commit real credentials to GitHub. Share this separately/securely with your facilitator per the submission checklist.)*

- Email: *(shared securely, not here)*
- Password: *(shared securely, not here)*

---

## Author

- **Name:** [YOUR FULL NAME]
- **Cohort:** PORA Tech Academy — [YOUR COHORT NAME/NUMBER]
- **Submission Date:** 27 July 2026
