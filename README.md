# Northstar Goods — COMP 4513 Assignment #2

A single-page React e-commerce storefront built with Vite, React Bootstrap, and React Router, powered by the [DummyJSON Products API](https://dummyjson.com/docs/products).

## Features

- Navigation across all views (`Home`, `Browse`, `About`, `Cart` with live item count badge) and repository link in the footer.
- Storefront banner with spotlight product, store highlights, top-rated featured products, and quick category shortcuts.
- **Browse View (`/browse`)** - Filters for Name, Category (taken from `Set`), Rating (1–5 stars), and Price (`Under` / `Over`), sorting (`Product Name`, `Price`, `Category`) without resetting filters, `Clear All` action, and splits products into pages.
- **Single Product View (`/product/:id`)** - Breadcrumb navigation, image enlarges when clicked, SKU, star ratings, stock status, quantity selector with toast notification, and tabbed Specifications/Reviews under seperate tabs.
- **Shopping Cart View (`/cart`)** - Cart persists in `localStorage`, confirmation dialogue before items delete, shipping method (`Standard`, `Express`, `Priority`) and destination (`Canada`, `United States`, `International`) selectors, free shipping over `$500`, `5%` tax for Canada only, and a basic checkout flow.
- **About Us Modal** - Project summary, tech used, author/repo links.

## File Structure

```text
src/
  components/
    AboutModal.jsx
    ConfirmModal.jsx
    FilterSidebar.jsx
    Footer.jsx
    Header.jsx
    LoadingSpinner.jsx
    PaginationBar.jsx
    ProductCard.jsx
    StarRating.jsx
    ToastAlerts.jsx
  utils/
    formatters.js
    shipping.js
  views/
    BrowseView.jsx
    CartView.jsx
    HomeView.jsx
    ProductView.jsx
  App.jsx
  index.css
  main.jsx
```

## Credits & Attribution

- **Product Data & Images**: [DummyJSON Products API](https://dummyjson.com/docs/products) (`https://dummyjson.com/products?limit=100`)
- **UI Components**: [React Bootstrap](https://react-bootstrap.netlify.app/) & [Bootstrap 5](https://getbootstrap.com/)
- **Routing**: [React Router](https://reactrouter.com/) (`HashRouter`)
