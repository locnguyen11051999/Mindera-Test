# Shopify Product Listing

Simple TypeScript Shopify product listing with sorting and pagination.

## Quick Start

1. **Install**
   ```bash
   npm install
   cd server && npm install && cd ..
   ```

2. **Environment**
   Create `.env`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```
   
   Create `server/.env`:
   ```
   SHOPIFY_SHOP_DOMAIN=your-shop-name
   SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-token
   SHOPIFY_API_VERSION=2024-01
   ```

3. **Run**
   ```bash
   npm run dev
   ```
   
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## Features

- Product listing with images/prices
- Sort by price.
- Mobile responsive
- TypeScript + Material-UI

Built with Node.js, Next.js, TypeScript, Shopify API.
