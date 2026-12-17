"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { CartLine } from "@/lib/cart";

const STORAGE_KEY = "sise-cart-v1";

type CartContextValue = {
  lines: CartLine[];
  addLine: (line: Omit<CartLine, "id">) => void;
  updateQuantity: (id: string, qty: number) => void;
  removeLine: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function readCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const saved = raw && JSON.parse(raw);
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

const noopSubscribe = () => () => {};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState(readCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage may be unavailable. Keep the in-memory cart usable.
    }
  }, [lines]);

  const addLine = useCallback((line: Omit<CartLine, "id">) => {
    const id = crypto.getRandomValues(new Uint32Array(4)).join("-");
    setLines((prev) => [...prev, { ...line, id }]);
  }, []);

  const updateQuantity = useCallback((id: string, qty: number) => {
    if (!Number.isSafeInteger(qty) || qty < 1) return;
    setLines((prev) =>
      prev.map((line) => (line.id === id ? { ...line, qty } : line)),
    );
  }, []);

  const removeLine = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({
      lines,
      addLine,
      updateQuantity,
      removeLine,
      clear,
    }),
    [lines, addLine, updateQuantity, removeLine, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  // Header and page can hydrate separately. Each needs its own empty server snapshot.
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return { ...ctx, lines: ready ? ctx.lines : [], ready };
}
