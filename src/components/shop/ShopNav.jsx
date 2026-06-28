"use client";

import Link from "next/link";
import { shopMenu } from "@/data/menu";
import ProductMegaMenu from "@/components/shop/ProductMegaMenu";

export default function ShopNav() {
  return (
    <ul className="md:flex items-center justify-between text-sm font-semibold text-slate-600 pt-4 md:pt-0 gap-6">
      {shopMenu.map((item) =>
        item.link === "/products" ? (
          <ProductMegaMenu key={item.link} />
        ) : (
          <li key={item.link}>
            <Link
              href={item.link}
              className="inline-block no-underline hover:text-blue-600 transition-colors"
            >
              {item.name}
            </Link>
          </li>
        )
      )}
    </ul>
  );
}
