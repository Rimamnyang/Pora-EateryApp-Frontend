# The Online Eatery — Frontend

React (Vite) frontend for a food ordering and management system, built to
consume the Online Eatery backend API.

## Tech Stack
- React 18 + Vite
- React Router v6
- Axios
- Tailwind CSS
- React Hook Form

## Folder Structure
```
src/
  assets/       Images, icons
  components/   Reusable UI (Navbar, Footer, MealCard, CategoryTabs, etc.)
  contexts/     AuthContext, CartContext
  hooks/        useAuth, useCart
  layouts/      MainLayout (public site), AdminLayout (admin sidebar)
  pages/        Route-level pages
  pages/admin/  Admin-only pages
  routes/       ProtectedRoute, AdminRoute guards
  services/     Axios instance + API call functions per resource
  App.jsx       Route configuration
  main.jsx      Entry point, wraps app in providers
```

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Copy `.env.example` to `.env` and set your backend URL:
   ```
   cp .env.example .env
   ```
   - For local dev against a local backend: `VITE_API_URL=http://localhost:5000/api`
   - For your deployed Render backend: `VITE_API_URL=https://your-backend.onrender.com/api`

3. Run the dev server:
   ```
   npm run dev
   ```
   Opens at `http://localhost:5173`.

## Pages

| Route | Access | Description |
|---|---|---|
| / | Public | Home / hero + featured meals |
| /about | Public | About the restaurant |
| /contact | Public | Contact form |
| /register | Public | Create an account |
| /login | Public | Log in |
| /menu | Public | Full menu with search + category tabs |
| /menu/:id | Public | Single meal detail |
| /cart | Public | Cart (works without login; login required at checkout) |
| /checkout | Protected | Delivery address + place order |
| /profile | Protected | View/update account |
| /orders | Protected | Order history + live status |
| /admin | Admin only | Dashboard metrics |
| /admin/categories | Admin only | Manage categories |
| /admin/menu | Admin only | Manage menu items |
| /admin/orders | Admin only | View orders, update status |

## Notes on state
- **Auth**: JWT + user object stored in `localStorage`, restored on page load via `AuthContext`.
- **Cart**: stored in `localStorage` too, so it survives a refresh even for guests.
- Axios automatically attaches the JWT to every request via an interceptor in `src/services/api.js` — you never need to pass the token manually.

## Before you deploy
- Set `VITE_API_URL` to your **live** backend URL as an environment variable on Vercel/Netlify (not hard-coded).
- Make sure your backend's `CLIENT_ORIGIN` includes your deployed frontend's URL, or requests will be blocked by CORS.
