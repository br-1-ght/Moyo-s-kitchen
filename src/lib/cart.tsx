import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { MenuItem } from "./meals";

export interface CartItem {
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addItem: (meal: Pick<MenuItem, "name" | "price" | "image">) => void;
  removeItem: (name: string) => void;
  updateQty: (name: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "moyos-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
  }, [items, hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((s, i) => s + i.quantity, 0);
    const total = items.reduce((s, i) => s + i.quantity * i.price, 0);
    return {
      items, count, total, isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      toggle: () => setIsOpen((v) => !v),
      addItem: (meal) => {
        setItems((prev) => {
          const existing = prev.find((p) => p.name === meal.name);
          if (existing) return prev.map((p) => p.name === meal.name ? { ...p, quantity: p.quantity + 1 } : p);
          return [...prev, { name: meal.name, price: meal.price, image: meal.image, quantity: 1 }];
        });
        setIsOpen(true);
      },
      removeItem: (name) => setItems((prev) => prev.filter((p) => p.name !== name)),
      updateQty: (name, qty) => setItems((prev) =>
        qty <= 0 ? prev.filter((p) => p.name !== name) : prev.map((p) => p.name === name ? { ...p, quantity: qty } : p)
      ),
      clear: () => setItems([]),
    };
  }, [items, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

// WhatsApp business number — replace with real number when available.
export const WHATSAPP_NUMBER = "2348000000000";

export function buildWhatsAppUrl(items: CartItem[], total: number) {
  const lines = [
    "Hello Moyo's Kitchen! I'd like to place an order:",
    "",
    ...items.map((i) => `• ${i.quantity} × ${i.name} — ₦${(i.price * i.quantity).toLocaleString()}`),
    "",
    `Total: ₦${total.toLocaleString()}`,
  ];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
