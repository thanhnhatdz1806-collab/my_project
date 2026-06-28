"use client";

import Link from "next/link";
import {formatCurrency} from "@/utils/Currency";
import Image from "next/image";
const IMAGE_BASE_URL=process.env.NEXT_PUBLIC_IMAGE_URL ?? "http://127.0.0.1:8000/storage"; 
export default function ProductCard({product}){
    const {id,product_name,price,image,slug,}=product;
    let imageUrl = image ? `${IMAGE_BASE_URL}/${image}` : null;

return(
    <Link
        href={`/products/${slug}`}
        className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow group block"
            >
        <div className="relative w-full aspect-square mb-3 overflow-hidden rounded bg-gray-50">
            <Image
                src={imageUrl}
                alt={product_name}
                fill
                className="object-cover group-hover:scale-105 transition-tranform duration-300"
                unoptimized          
            />
            </div>
            <h4 className="font-medium text-gray-800 truncate">{product_name}</h4>
             <div className="mb-4 flex items-center gap-2">
                {product.sale_price && product.sale_price > 0 ? (
             <>
             <span className="text-xl font-bold text-red-500">
                 {formatCurrency(product.sale_price)}
                    </span>
            <span className="text-sm text-gray-400 line-through">
                 {formatCurrency(product.price)}
                     </span>
            </>
        ) : (
                <span className="text-xl font-bold text-slate-900">
      {             formatCurrency(product.price)}
                    </span>
              )}
                </div>  
                <button className="w-full py-3 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
                  <i className="fa-solid fa-cart-plus"></i>
                  Add to Cart
                </button>
            </Link>
    
)}