"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCategoriesByPageSize, deleteCategory } from "@/services/categoryServices";
import { getProductsByCategorySlug } from "@/services/productServices";
import { AdminTableCategory } from "@/components/admin/table/AdminTable";
import Pagination from "@/components/common/Pagination";

const PAGE_SIZE = 10;

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      try {
        setLoading(true);
        const res = await getCategoriesByPageSize({
          "pagination[page]": page,
          "pagination[pageSize]": PAGE_SIZE,
        });
        // set initial categories data
        const cats = res.data || [];
        setCategories(cats);
        setPagination(res.pagination);
        // fetch product counts for each category (parallel)
        try {
          const counts = await Promise.all(
            cats.map(async (cat) => {
              try {
                const prodRes = await getProductsByCategorySlug(cat.slug, {
                  "pagination[page]": 1,
                  "pagination[pageSize]": 1,
                });
                // prefer pagination.total when available
                return prodRes?.pagination?.total ?? (Array.isArray(prodRes?.data) ? prodRes.data.length : 0);
              } catch (err) {
                return 0;
              }
            })
          );

          const merged = cats.map((c, i) => ({ ...c, count: counts[i] || 0 }));
          setCategories(merged);
        } catch (err) {
          console.error("Error fetching category product counts:", err);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, [page]);

  function handleEditCategory(id) {
    window.location.href = `/admin/categories/edit?id=${id}`;
  }

  async function handleDeleteCategory(id) {
    const confirmed = window.confirm("Bạn có chắc muốn xóa danh mục này không?");
    if (!confirmed) return;
    try {
      setLoading(true);
      await deleteCategory(id);
      setCategories((prev) => prev.filter((category) => category.id !== id));
    } catch (error) {
      console.error("Error deleting category:", error);
      window.alert("Xóa danh mục thất bại. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Quản lý danh mục</h1>

        <Link
          href="/admin/categories/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Thêm danh mục
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {loading ? (
          <p className="p-6 text-gray-500">Đang tải...</p>
        ) : (
          <AdminTableCategory
            categories={categories}
            onEditCategory={handleEditCategory}
            onDeleteCategory={handleDeleteCategory}
          />
        )}
      </div>

      {!loading && pagination && pagination.pageCount > 1 && (
        <Pagination
          currentPage={pagination.page}
          pageCount={pagination.pageCount}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
