"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getCategories } from "@/services/categoryServices";

export default function ProductMegaMenu() {
  const [categories, setCategories] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeParentId, setActiveParentId] = useState(null);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await getCategories();
        const list = Array.isArray(res) ? res : res?.data || [];
        setCategories(list.filter((c) => c.status === 1));
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    }

    fetchCategories();
  }, []);

  const parentCategories = categories.filter(
    (c) => Number(c.parent_id) === 0
  );

  const getChildCategories = (parentId) =>
    categories.filter((c) => Number(c.parent_id) === Number(parentId));

  return (
    <li
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => {
        setIsOpen(false);
        setActiveParentId(null);
      }}
    >
      <Link
        href="/products"
        className="inline-flex items-center gap-1 no-underline hover:text-blue-600 transition-colors"
      >
        Sản phẩm
        <i className="fa-solid fa-chevron-down text-[10px] mt-0.5" />
      </Link>

      {isOpen && (
        <div className="absolute left-0 top-full pt-2 z-50">
          <div className="bg-white border border-slate-200 rounded-lg shadow-lg min-w-[220px] py-2">
            <Link
              href="/products"
              className="block px-4 py-2.5 text-slate-800 hover:bg-slate-50 hover:text-blue-600 transition-colors font-semibold"
            >
              Tất cả sản phẩm
            </Link>

            {parentCategories.length > 0 && (
              <div className="border-t border-slate-100 my-1" />
            )}

            {parentCategories.map((parent) => {
              const children = getChildCategories(parent.id);
              const isActive = activeParentId === parent.id;

              return (
                <div
                  key={parent.id}
                  className="relative"
                  onMouseEnter={() => setActiveParentId(parent.id)}
                >
                  <Link
                    href={`/products?category=${parent.slug}`}
                    className={`flex items-center justify-between gap-4 px-4 py-2.5 transition-colors ${
                      isActive
                        ? "bg-slate-50 text-blue-600"
                        : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                    }`}
                  >
                    <span>{parent.category_name}</span>
                    {children.length > 0 && (
                      <i className="fa-solid fa-chevron-right text-[10px] text-slate-400" />
                    )}
                  </Link>

                  {isActive && children.length > 0 && (
                    <div className="absolute left-full top-0 -ml-1 pl-1">
                      <div className="bg-white border border-slate-200 rounded-lg shadow-lg min-w-[200px] py-2">
                        {children.map((child) => (
                          <Link
                            key={child.id}
                            href={`/products?category=${child.slug}`}
                            className="block px-4 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                          >
                            {child.category_name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </li>
  );
}
