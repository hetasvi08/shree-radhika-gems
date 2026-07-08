# Shree Radhika Gems

A production-oriented MERN monorepo for a gemstone e-commerce platform focused on certified natural gemstones, astrology guidance, wholesale buying, and luxury retail experiences.

## Stack

- Frontend: React 19, Vite, React Router, Redux Toolkit, Tailwind CSS, Framer Motion, Axios, React Hook Form, TanStack Query
- Backend: Node.js, Express, MongoDB Atlas, Mongoose, JWT, Cloudinary
- Integrations: Razorpay, Stripe, PayPal, Google Login, WhatsApp, email, SMS

## Scripts

- `npm run dev` - run web and API concurrently
- `npm run build` - build all workspaces
- `npm run lint` - lint all workspaces
- `npm run typecheck` - run type checks

## Structure

- `apps/web` - customer-facing site, dashboards, and admin UI
- `apps/api` - REST API, authentication, models, and integrations

## Environment

Copy `.env.example` to your environment files and fill in the credentials for MongoDB Atlas, Cloudinary, JWT, and payment providers.
