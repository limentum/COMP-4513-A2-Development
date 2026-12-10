/**
 * @file App.jsx
 * Root that manages product API fetch, localStorage cart persistence,
 * toast notifications, About modal state, and React Router view routing.
 */

import { useEffect, useState } from 'react';
import { Alert, Button, Container } from 'react-bootstrap';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import AboutModal from './components/AboutModal';
import Footer from './components/Footer';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';
import ToastAlerts from './components/ToastAlerts';
import BrowseView from './views/BrowseView';
import CartView from './views/CartView';
import HomeView from './views/HomeView';
import ProductView from './views/ProductView';

const PRODUCTS_API_URL = 'https://dummyjson.com/products?limit=100';
const CART_STORAGE_KEY = 'comp4513_cart';

/**
 * Loads saved cart items safely from localStorage.
 * @returns {Array<object>}
 */
function loadSavedCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Root application component.
 */
function App() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fetchAttempt, setFetchAttempt] = useState(0);

  const [cartItems, setCartItems] = useState(loadSavedCart);
  const [showAbout, setShowAbout] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      // Set loading to true and clear any previous errors
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(PRODUCTS_API_URL);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`); // Throw error if response is not ok
        }
        const data = await response.json();
        setProducts(Array.isArray(data.products) ? data.products : []);
      } catch (err) {
        setError(err.message || 'Failed to fetch products.');
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [fetchAttempt]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in problematic browsers
    }
  }, [cartItems]);

  function addToast(title, message, variant = 'dark') {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, message, variant }]);
  }

  function removeToast(id) {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }

  function handleAddToCart(product, quantity = 1) {
    const safeQty = Math.max(1, Math.floor(Number(quantity) || 1));

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + safeQty } : item,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity: safeQty,
        },
      ];
    });

    addToast('Added to Cart', `${safeQty} × "${product.title}" added to your cart.`, 'success');
  }

  // Update the quantity of a product in the cart
  function handleUpdateQuantity(productId, nextQuantity) {
    const safeQty = Math.max(1, Math.floor(Number(nextQuantity) || 1));
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: safeQty } : item)),
    );
  }

  // Remove a product from the cart
  function handleRemoveItem(productId) {
    const target = cartItems.find((item) => item.id === productId);
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    if (target) {
      addToast('Item Removed', `"${target.title}" was removed from your cart.`, 'danger');
    }
  }

  // Clear the cart and show a success toast, then redirect to home
  function handleCheckout() {
    setCartItems([]);
    addToast(
      'Order Placed',
      'Thank you for your purchase! Your cart has been cleared.',
      'success',
    );
    navigate('/');
  }

  function handleRetryFetch() {
    setFetchAttempt((count) => count + 1);
  }

  // Render the catalog view
  function renderCatalogView(view) {
    if (loading) {
      return (
        <Container className="py-5">
          <LoadingSpinner message="Loading products..." />
        </Container>
      );
    }

    if (error) {
      return (
        <Container className="py-5">
          <Alert variant="danger" className="d-flex align-items-center justify-content-between">
            <span>Unable to load products: {error}</span>
            <Button variant="outline-danger" size="sm" onClick={handleRetryFetch}>
              Retry
            </Button>
          </Alert>
        </Container>
      );
    }

    return view;
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header cartCount={cartCount} onOpenAbout={() => setShowAbout(true)} />

      <main className="flex-grow-1">
        <Routes>
          <Route
            path="/"
            element={renderCatalogView(
              <HomeView products={products} onAddToCart={handleAddToCart} />,
            )}
          />
          <Route
            path="/browse"
            element={renderCatalogView(
              <BrowseView products={products} onAddToCart={handleAddToCart} />,
            )}
          />
          <Route
            path="/product/:id"
            element={renderCatalogView(
              <ProductView products={products} onAddToCart={handleAddToCart} />,
            )}
          />
          <Route
            path="/cart"
            element={
              <CartView
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onCheckout={handleCheckout}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onOpenAbout={() => setShowAbout(true)} />

      <AboutModal show={showAbout} onHide={() => setShowAbout(false)} />
      <ToastAlerts toasts={toasts} onClose={removeToast} />
    </div>
  );
}

export default App;
