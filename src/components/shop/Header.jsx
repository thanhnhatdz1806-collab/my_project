import Link from "next/link";
import ShopNav from "@/components/shop/ShopNav";

export default function ShopHeader() {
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
          <Link className="flex items-center tracking-wide no-underline hover:no-underline font-extrabold text-slate-800 text-2xl gap-2" href="/">
            <i className="fa-solid fa-car-side text-blue-600"></i>
            NHAT<span className="text-blue-600">STORE</span>
          </Link>
        </div>

        <div className="order-2 md:order-3 flex items-center gap-4 text-slate-600" id="nav-content">
          <Link className="inline-block no-underline hover:text-blue-600 transition-colors" href="/products">
            <i className="fa-solid fa-magnifying-glass text-lg"></i>
          </Link>

          <Link className="inline-block no-underline hover:text-blue-600 transition-colors" href="/login">
            <i className="fa-regular fa-user text-lg"></i>
          </Link>

          <Link className="inline-block no-underline hover:text-blue-600 transition-colors relative" href="/cart">
            <i className="fa-solid fa-cart-shopping text-lg"></i>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
