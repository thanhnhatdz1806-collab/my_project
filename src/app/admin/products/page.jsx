"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProductsByPageSize, deleteProduct } from "@/services/productServices";
import { AdminTable } from "@/components/admin/table/AdminTable";
import Pagination from "@/components/common/Pagination";

const PAGE_SIZE = 10;

export default function ProductsAdmin() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await getProductsByPageSize({
          "pagination[page]": page,
          "pagination[pageSize]": PAGE_SIZE,
        });
        setProducts(res.data);
        setPagination(res.pagination);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [page]);

  async function handleDeleteProduct(id) {
    const confirmed = window.confirm("Bạn có chắc muốn xóa sản phẩm này không?");
    if (!confirmed) return;
    try {
      setLoading(true);
      await deleteProduct(id);
      setProducts((prev) => prev.filter((product) => product.id !== id));
    } catch (error) {
      console.error("Error deleting product:", error);
      window.alert("Xóa sản phẩm thất bại. Vui lòng thử lại.");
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
        <h1 className="text-3xl font-bold">Quản lý Sản Phẩm</h1>

        <Link
          href="/admin/products/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Thêm Sản phẩm
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {loading ? (
          <p className="p-6 text-gray-500">Đang tải...</p>
        ) : (
          <AdminTable products={products} onDeleteProduct={handleDeleteProduct} />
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
