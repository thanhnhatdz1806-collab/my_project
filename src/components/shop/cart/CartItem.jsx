"use client";

import Image from "next/image";
import { formatCurrency } from "@/utils/Currency";

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_URL ?? "http://127.0.0.1:8000/storage";
  const unitPrice = Number(item.salePrice ?? item.sale_price ?? item.price ?? 0);
  const imageUrl = item.image ? `${IMAGE_BASE_URL}/${item.image}` : null;
  const displayPrice = unitPrice > 0 ? unitPrice : Number(item.price ?? 0);

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
      <div className="flex items-center gap-4">
        <div className="relative h-24 w-24 overflow-hidden rounded-xl bg-slate-100">
          {imageUrl ? (
            <Image src={imageUrl} alt={item.product_name} fill className="object-cover" unoptimized />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
              No image
            </div>
          )}
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">{item.product_name}</h3>
          <p className="mt-1 text-sm text-slate-500">{formatCurrency(displayPrice)}</p>
        </div>
      </div>

      <div className="ml-auto flex flex-col items-start gap-3 sm:items-end">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, Number(item.qty || 1) - 1)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-lg text-slate-700 hover:border-slate-900 hover:text-slate-900"
          >
            −
          </button>
          <input
            type="number"
            min="1"
            value={item.qty || 1}
            onChange={(event) => onUpdateQuantity(item.id, event.target.value)}
            className="h-8 w-14 rounded border border-slate-300 text-center text-sm"
          />
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, Number(item.qty || 1) + 1)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-lg text-slate-700 hover:border-slate-900 hover:text-slate-900"
          >
            +
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-lg font-semibold text-slate-900">
            {formatCurrency(displayPrice * Number(item.qty || 1))}
          </span>
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="text-sm font-medium text-red-500 hover:text-red-700"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}