"use client";

import { useEffect, useState } from "react";
import { getCategoriesByPageSize } from "@/services/categoryServices";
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
        setCategories(res.data);
        setPagination(res.pagination);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, [page]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Quản lý danh mục</h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          + Thêm danh mục
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {loading ? (
          <p className="p-6 text-gray-500">Đang tải...</p>
        ) : (
          <AdminTableCategory categories={categories} />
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
