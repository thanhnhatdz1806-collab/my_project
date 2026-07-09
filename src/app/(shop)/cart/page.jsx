"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CartItem from "@/components/shop/cart/CartItem";
import { calculateTotals, clearCart, getCartItems, removeFromCart, updateCartItemQty } from "@/services/cartServices";
import { formatCurrency } from "@/utils/Currency";

export default function Cart() {
  const [cartItems, setCartItems] = useState(() => getCartItems());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCartItems(getCartItems());
    setMounted(true);
  }, []);

  const totals = calculateTotals(cartItems);
  const subtotal = Number(totals?.subtotal ?? 0);
  const shipFee = Number(totals?.shipFee ?? 0);
  const total = Number(totals?.total ?? 0);

  const handleQtyChange = (productId, qty) => {
    const nextItems = updateCartItemQty(productId, qty);
    setCartItems(nextItems);
  };

  const handleRemove = (productId) => {
    const nextItems = removeFromCart(productId);
    setCartItems(nextItems);
  };

  const handleClearCart = () => {
    setCartItems(clearCart());
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Shopping cart</p>
          <h1 className="text-3xl font-bold text-slate-900">Your cart</h1>
        </div>
        {cartItems.length > 0 && (
          <button
            type="button"
            onClick={handleClearCart}
            className="text-sm font-semibold text-red-500 hover:text-red-700"
          >
            Clear cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Your cart is empty</h2>
          <p className="mt-2 text-slate-500">Add some products to continue shopping.</p>
          <Link
            href="/products"
            className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.6fr_0.8fr]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={handleQtyChange}
                onRemove={handleRemove}
              />
            ))}
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>
            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span className={shipFee === 0 ? "font-semibold text-green-600" : ""}>
                  {shipFee === 0 ? "Free" : formatCurrency(shipFee)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Link
                href="/checkout"
                className="flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                Proceed to checkout
              </Link>
              <Link
                href="/products"
                className="flex items-center justify-center rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
              >
                Continue shopping
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}