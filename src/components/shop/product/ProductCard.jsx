"use client";

import Link from "next/link";
import Image from "next/image";
import { formatCurrency } from "@/utils/Currency";
import { addToCart } from "@/services/cartServices";

const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_URL ?? "http://127.0.0.1:8000/storage";

export default function ProductCard({ product }) {
  const { product_name, price, image, slug } = product;
  const imageUrl = image ? `${IMAGE_BASE_URL}/${image}` : null;

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="group block rounded-lg bg-white p-4 shadow transition-shadow hover:shadow-md">
      <Link href={`/products/${slug}`} className="block">
        <div className="relative mb-3 aspect-square w-full overflow-hidden rounded bg-gray-50">
          <Image
            src={imageUrl}
            alt={product_name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
        </div>
        <h4 className="truncate font-medium text-gray-800">{product_name}</h4>
        <div className="mb-4 flex items-center gap-2">
          {product.sale_price && product.sale_price > 0 ? (
            <>
              <span className="text-xl font-bold text-red-500">{formatCurrency(product.sale_price)}</span>
              <span className="text-sm text-gray-400 line-through">{formatCurrency(product.price)}</span>
            </>
          ) : (
            <span className="text-xl font-bold text-slate-900">{formatCurrency(product.price)}</span>
          )}
        </div>
      </Link>

      <button
        type="button"
        onClick={handleAddToCart}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-3 font-bold text-white transition-colors hover:bg-blue-600"
      >
        <i className="fa-solid fa-cart-plus"></i>
        Add to Cart
      </button>
    </div>
  );
}