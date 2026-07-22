# Velour — Online Store

A beautiful, HTML-based e-commerce site for selling shoes, clothes, bags, and accessories.

## Pages

- **Shop** (`index.html`) — Browse products, filter by category, add to cart
- **Cart** (`cart.html`) — Review items, adjust quantities, checkout

## Features

- 12 curated products across 4 categories (Shoes, Clothes, Bags, Accessories)
- One-click **Add to cart** with toast confirmation
- Category filters on the shop page
- Persistent cart (saved in browser localStorage)
- Quantity controls and order summary
- Simple checkout form with order confirmation
- Free shipping on orders over $75
- Warm, elegant design with responsive layout

## Run locally

Open `index.html` in your browser, or start a local server:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080`.

## Customize

- Edit products in `app.js` (`PRODUCTS` array)
- Change colors and fonts in `styles.css` (`:root` variables)
- Update store name and copy in `index.html` and `cart.html`
