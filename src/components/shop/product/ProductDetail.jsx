"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { formatCurrency } from "@/utils/Currency";
import { addToCart } from "@/services/cartServices";

const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_URL ?? "http://127.0.0.1:8000/storage";

export default function ProductDetail({ product }) {
  const [quantity, setQuantity] = useState(1);
  const { product_name, price, image, description, sale_price, qty, status } = product;

  const imageUrl = useMemo(() => {
    if (!image) return "/images/placeholder.png";
    if (image.startsWith("http") || image.startsWith("/")) return image;
    return `${IMAGE_BASE_URL}/${image}`;
  }, [image]);

  const displayPrice = Number(sale_price && Number(sale_price) > 0 ? sale_price : price ?? 0);
  const originalPrice = Number(price ?? 0);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1.05fr_0.95fr] lg:p-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white">
            <Image
              src={imageUrl}
              alt={product_name}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                {status == 1 ? "Còn hàng" : "Tạm hết hàng"}
              </span>
              {Number(qty) > 0 && (
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                  Sẵn có {qty} sản phẩm
                </span>
              )}
            </div>

            <h1 className="text-3xl font-bold text-slate-900">{product_name}</h1>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-red-500">{formatCurrency(displayPrice)}</span>
              {Number(originalPrice) > Number(displayPrice) && (
                <span className="text-lg text-slate-400 line-through">{formatCurrency(originalPrice)}</span>
              )}
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Mô tả</p>
              <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-600">
                {description || "Sản phẩm đang được cập nhật mô tả chi tiết."}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-700">Số lượng</span>
              <div className="flex items-center rounded-full border border-slate-300">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="flex h-10 w-10 items-center justify-center text-xl text-slate-700 hover:bg-slate-100"
                >
                  −
                </button>
                <span className="min-w-12 text-center text-sm font-semibold text-slate-900">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="flex h-10 w-10 items-center justify-center text-xl text-slate-700 hover:bg-slate-100"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
            >
              <i className="fa-solid fa-cart-plus"></i>
              Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}