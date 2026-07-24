import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("mc_cart") || "[]"); } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("mc_cart", JSON.stringify(cart));
  }, [cart]);

  const addItem = (med) => {
    setCart(prev => {
      const idx = prev.findIndex(p => p.medicine_id === med.id);
      if (idx >= 0) {
        const next = [...prev]; next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 }; return next;
      }
      return [...prev, { medicine_id: med.id, name: med.name, price: med.price, quantity: 1, image: med.image }];
    });
  };

  const updateQty = (medicine_id, qty) => {
    setCart(prev => prev.map(p => p.medicine_id === medicine_id ? { ...p, quantity: Math.max(1, qty) } : p));
  };

  const removeItem = (medicine_id) => setCart(prev => prev.filter(p => p.medicine_id !== medicine_id));
  const clear = () => setCart([]);
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const count = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addItem, updateQty, removeItem, clear, total, count }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
