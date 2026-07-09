"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ShopNav from "@/components/shop/ShopNav";
import { useAuth } from "@/context/AuthContext";
import { getCartItems } from "@/services/cartServices";

export default function ShopHeader() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [cartCount, setCartCount] = useState(0);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const displayName =
    user?.name ||
    user?.username ||
    user?.email ||
    user?.users_name ||
    user?.data?.name ||
    user?.data?.username ||
    user?.data?.email ||
    user?.data?.users_name ||
    "Tài khoản";

  useEffect(() => {
    const syncCartCount = () => {
      const items = getCartItems();
      const count = items.reduce((sum, item) => sum + Number(item.qty || 1), 0);
      setCartCount(count);
    };

    syncCartCount();
    window.addEventListener("storage", syncCartCount);
    window.addEventListener("cart:updated", syncCartCount);

    return () => {
      window.removeEventListener("storage", syncCartCount);
      window.removeEventListener("cart:updated", syncCartCount);
    };
  }, []);

  return (
    <nav id="header" className="w-full z-30 top-0 py-1 bg-white border-b border-slate-200 sticky">
      <div className="w-full container mx-auto flex flex-wrap items-center justify-between mt-0 px-6 py-3">
        <label htmlFor="menu-toggle" className="cursor-pointer md:hidden block text-slate-700">
          <i className="fa-solid fa-bars text-xl"></i>
        </label>
        <input className="hidden" type="checkbox" id="menu-toggle" />

        <div className="hidden md:flex md:items-center md:w-auto w-full order-3 md:order-1" id="menu">
          <nav>
            <ShopNav />
          </nav>
        </div>

        <div className="order-1 md:order-2">
          <Link
            className="flex items-center tracking-wide no-underline hover:no-underline font-extrabold text-slate-800 text-2xl gap-2"
            href="/"
          >
            <i className="fa-solid fa-car-side text-blue-600"></i>
            NHAT<span className="text-blue-600">STORE</span>
          </Link>
        </div>

        <div className="order-2 md:order-3 flex items-center gap-4 text-slate-600" id="nav-content">
          <Link
            className="inline-block no-underline hover:text-blue-600 transition-colors"
            href="/products"
          >
            <i className="fa-solid fa-magnifying-glass text-lg"></i>
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/profile"
                className="inline-block font-medium text-slate-800 hover:text-blue-600 transition-colors"
              >
                {displayName}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
              >
                <i className="fa-solid fa-right-from-bracket"></i>
                Đăng xuất
              </button>
            </div>
          ) : (
            <Link
              className="inline-flex items-center gap-2 no-underline hover:text-blue-600 transition-colors"
              href="/login"
            >
              <span>Đăng nhập</span>
              <i className="fa-regular fa-user text-lg"></i>
            </Link>
          )}

          <Link
            className="inline-block no-underline hover:text-blue-600 transition-colors relative"
            href="/cart"
          >
            <i className="fa-solid fa-cart-shopping text-lg"></i>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}