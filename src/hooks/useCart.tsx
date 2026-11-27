"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products } from "@/data/products";
import {
  addLine,
  cartCount,
  cartSubtotal,
  lineKey,
  removeLine,
  sanitizeCart,
  updateQty,
} from "@/lib/cart";
import type { CartLine } from "@/types/cart";

const STORAGE_KEY = "monolit-cart-v1";

type CartContextValue = {
  lines: CartLine[];
  hydrated: boolean;
  count: number;
  subtotal: number;
  isOpen: boolean;
  addItem: (productId: string, size: string, color: string, qty?: number) => void;
  updateItem: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      setLines(sanitizeCart(raw ? JSON.parse(raw) : [], products));
    } catch {
      setLines([]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Penyimpanan penuh atau diblokir: keranjang tetap jalan di sesi ini.
    }
  }, [lines, hydrated]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      try {
        setLines(sanitizeCart(event.newValue ? JSON.parse(event.newValue) : [], products));
      } catch {
        setLines([]);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addItem = useCallback((productId: string, size: string, color: string, qty = 1) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    setLines((current) => addLine(current, { productId, size, color, qty }, product.stock));
    setIsOpen(true);
  }, []);

  const updateItem = useCallback((key: string, qty: number) => {
    setLines((current) => {
      const line = current.find((item) => lineKey(item) === key);
      const product = line ? products.find((item) => item.id === line.productId) : undefined;
      if (!line || !product) return current;
      return updateQty(current, key, qty, product.stock);
    });
  }, []);

  const removeItem = useCallback((key: string) => {
    setLines((current) => removeLine(current, key));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      hydrated,
      count: cartCount(lines),
      subtotal: cartSubtotal(lines, products),
      isOpen,
      addItem,
      updateItem,
      removeItem,
      clearCart,
      openCart,
      closeCart,
    }),
    [lines, hydrated, isOpen, addItem, updateItem, removeItem, clearCart, openCart, closeCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart harus dipakai di dalam CartProvider");
  }
  return context;
}
