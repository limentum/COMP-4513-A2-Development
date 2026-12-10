# Northstar Goods — COMP 4513 Assignment #2

**Note**: I initially had a combined repo, before I realized the project had to be split into a "Development" and "Production" repo. I have since arranged everything correctly, and the production repo can found at: [https://github.com/limentum/COMP-4513-A2-Production](https://github.com/limentum/COMP-4513-A2-Production)

A single-page React e-commerce site built with Vite, React Bootstrap/Bootstrap 5, and React Router, powered by the [DummyJSON Products API](https://dummyjson.com/docs/products), as well as [GitHub Pages](https://pages.github.com/).

**Site URL**: [https://projects.limentum.com/COMP-4513-A2-Production/](https://projects.limentum.com/COMP-4513-A2-Production/)

## Features

- Navigation across all views (`Home`, `Browse`, `About`, `Cart` with live item count badge) and repository link in the footer.
- Storefront banner, top-rated featured products, and quick category shortcuts.
- **Browse View (`/browse`)** - Filters for Name, Category (taken from `Set`), Rating (1–5 stars), and Price (`Under` / `Over`), sorting (`Product Name`, `Price`, `Category`) without resetting filters, `Clear All` action, and splits products into pages.
- **Single Product View (`/product/:id`)** - Breadcrumb navigation, image enlarges when clicked, SKU, star ratings, stock status, quantity selector with toast notification, and tabbed Specifications/Reviews under seperate tabs.
- **Shopping Cart View (`/cart`)** - Cart persists in `localStorage`, confirmation dialogue before items delete, shipping method (`Standard`, `Express`, `Priority`) and destination (`Canada`, `United States`, `International`) selectors, free shipping over `$500`, `5%` tax for Canada only, and a basic checkout flow.
- **About Us Modal** - Project summary, tech used, author/repo links.
- Added decent ARIA accessibility, since I've messed around with it before in personal projects, and it's good practice.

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

- [DummyJSON Products API](https://dummyjson.com/docs/products) (`https://dummyjson.com/products?limit=100`)
- [React Bootstrap](https://react-bootstrap.netlify.app/) & [Bootstrap 5](https://getbootstrap.com/)
- Routing: [React Router](https://reactrouter.com/) (`HashRouter`)
- **AI Use**: While I wanted to keep most of my code hand-written, I used Gemini for assistance/guidance with Bootstrap 5. I had previous Bootstrap experience for personal projects, but still felt pretty rusty with the framework.
