/**
 * @file shipping.js
 * Shipping rate tables, tax rules, and cart total calculations.
 */
export const SHIPPING_METHODS = ['Standard', 'Express', 'Priority'];

export const DESTINATIONS = ['Canada', 'United States', 'International'];

export const FREE_SHIPPING_THRESHOLD = 500;

// Shipping rates for each method and destination
export const SHIPPING_RATES = {
  Standard: {
    Canada: 10,
    'United States': 15,
    International: 20,
  },
  Express: {
    Canada: 25,
    'United States': 25,
    International: 30,
  },
  Priority: {
    Canada: 35,
    'United States': 50,
    International: 50,
  },
};

/**
 * Calculates merchandise subtotal, shipping fee, 5% tax for Canada only, and order total.
 * Shipping is free when merchandise is greater than $500.
 * @param {Array<{price: number, quantity: number}>} cartItems - Current items in the cart.
 * @param {string} shippingMethod - Selected shipping tier ("Standard", "Express", or "Priority").
 * @param {string} destination - Selected destination ("Canada", "United States", or "International").
 * @returns {{merchandise: number, shipping: number, tax: number, total: number, isFreeShipping: boolean}}
 */
export function calculateCartSummary(cartItems, shippingMethod, destination) {
  const merchandise = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0,
  );

  // Return 0 for all values if the cart is empty or merchandise subtotal is 0
  if (cartItems.length === 0 || merchandise <= 0) {
    return {
      merchandise: 0,
      shipping: 0,
      tax: 0,
      total: 0,
      isFreeShipping: false,
    };
  }

  // Check if the merchandise subtotal is greater than $500
  const isFreeShipping = merchandise > FREE_SHIPPING_THRESHOLD;
  let shipping = 0;
  if (!isFreeShipping) {
    const methodRates = SHIPPING_RATES[shippingMethod];
    if (methodRates && methodRates[destination] !== undefined) {
      shipping = methodRates[destination];
    } else {
      shipping = 10;
    }
  }
  const tax = destination === 'Canada' ? merchandise * 0.05 : 0;
  const total = merchandise + shipping + tax;

  return {
    merchandise,
    shipping,
    tax,
    total,
    isFreeShipping,
  };
}
