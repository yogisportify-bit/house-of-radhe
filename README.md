# The House of Radhe — React & Vite E-Commerce Storefront

A standalone, production-ready React + Vite e-commerce application for **The House of Radhe**, preserving the heritage luxury design inspired by Mahira Select without any Shopify dependencies.

## Tech Stack
- **React 18** + **Vite**
- **React Router DOM v6** (11 complete routes)
- **Context API** (`CartContext`, `WishlistContext`) with `localStorage` persistence
- **Local JSON** (`src/data/products.json`, `src/data/collections.json`, `src/data/siteConfig.js`) behind a clean `src/services/api.js` abstraction layer ready for future **Java Spring Boot + MySQL + JWT** integration.

## Getting Started (VS Code)

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Future Backend Integration
`src/services/api.js` centralizes all product, collection, and search queries so you can replace local JSON imports with `fetch()` calls to your Java Spring Boot REST API (`/api/products`, `/api/collections`, `/api/orders`, `/api/auth/login`).
