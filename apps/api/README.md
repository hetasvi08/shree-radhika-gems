# Shree Radhika Gems API

REST API for authentication, catalog, commerce, wholesale, certificates, content, and admin management.

## Main Modules

- Auth: JWT, refresh tokens, Google login
- Catalog: products, categories, certificates, reviews
- Commerce: orders, order items, wishlists
- Content: blogs, appointments, coupons, settings, notifications
- Wholesale: dealers and RFQs

## Environment

Use the root `.env.example` as the source of truth for required variables.

## Run

- `npm run dev --workspace @shree-radhika-gems/api`
- `npm run build --workspace @shree-radhika-gems/api`
