"use client";

import { cartStorageKey } from "@/lib/config";
import type { CartItem } from "@/lib/types";
import {
  startTransition,
  createContext,
  useContext,
  useEffect,
  useEffectEvent,
  useMemo,
  useState,
} from "react";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (item: CartItem) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function getItemKey(item: Pick<CartItem, "productId" | "size">) {
  return `${item.productId}:${item.size}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const hydrateCart = useEffectEvent(() => {
    const stored = window.localStorage.getItem(cartStorageKey);

    if (stored) {
      setItems(JSON.parse(stored) as CartItem[]);
    }

    setHydrated(true);
  });

  useEffect(() => {
    hydrateCart();
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(cartStorageKey, JSON.stringify(items));
  }, [hydrated, items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      addItem: (item) => {
        startTransition(() => {
          setItems((current) => {
            const key = getItemKey(item);
            const existing = current.find((entry) => getItemKey(entry) === key);

            if (!existing) {
              return [...current, item];
            }

            return current.map((entry) =>
              getItemKey(entry) === key
                ? { ...entry, quantity: Math.min(entry.quantity + item.quantity, 10) }
                : entry,
            );
          });
        });
      },
      removeItem: (key) => {
        startTransition(() => {
          setItems((current) => current.filter((item) => getItemKey(item) !== key));
        });
      },
      updateQuantity: (key, quantity) => {
        startTransition(() => {
          setItems((current) =>
            current
              .map((item) =>
                getItemKey(item) === key
                  ? { ...item, quantity: Math.max(1, Math.min(quantity, 10)) }
                  : item,
              )
              .filter((item) => item.quantity > 0),
          );
        });
      },
      clearCart: () => {
        startTransition(() => {
          setItems([]);
        });
      },
    }),
    [items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider.");
  }

  return context;
}
