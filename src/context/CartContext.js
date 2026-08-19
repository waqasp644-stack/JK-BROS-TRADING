import {
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return (
        JSON.parse(
          localStorage.getItem('jk-bros-cart')
        ) || []
      );
    } catch {
      return [];
    }
  });

  const persist = (next) => {
    setCart(next);

    localStorage.setItem(
      'jk-bros-cart',
      JSON.stringify(next)
    );
  };

  const addToCart = (
    product,
    quantity = 1
  ) => {
    const existing = cart.find(
      (item) => item.id === product.id
    );

    const next = existing
      ? cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity + quantity,
              }
            : item
        )
      : [
          ...cart,
          {
            ...product,
            quantity,
          },
        ];

    persist(next);
  };

  const updateQuantity = (
    id,
    quantity
  ) => {
    if (quantity <= 0) {
      return removeFromCart(id);
    }

    persist(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity,
            }
          : item
      )
    );
  };

  const removeFromCart = (id) => {
    persist(
      cart.filter(
        (item) => item.id !== id
      )
    );
  };

  const clearCart = () => {
    persist([]);
  };

  const totals = useMemo(
    () => ({
      items: cart.reduce(
        (sum, item) =>
          sum + item.quantity,
        0
      ),

      subtotal: cart.reduce(
        (sum, item) =>
          sum +
          item.price * item.quantity,
        0
      ),

      shipping: cart.length
        ? cart.reduce(
            (sum, item) =>
              sum +
              item.price * item.quantity,
            0
          ) >= 250
          ? 0
          : 25
        : 0,
    }),
    [cart]
  );

  const value = {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    ...totals,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartContext);

  if (!value) {
    throw new Error(
      'useCart must be used inside CartProvider'
    );
  }

  return value;
}