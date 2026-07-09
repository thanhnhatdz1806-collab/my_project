"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getCategoryById, updateCategory } from "@/services/categoryServices";

export default function AdminCategoryEditPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryId = searchParams?.get("id");

  const [formData, setFormData] = useState({
    category_name: "",
    slug: "",
    description: "",
    status: 1,
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadCategory() {
      if (!categoryId) {
        setError("Không tìm thấy ID danh mục.");
        setFetching(false);
        return;
      }
      try {
        const category = await getCategoryById(categoryId);
        setFormData({
          category_name: category.category_name || category.name || "",
          slug: category.slug || "",
          description: category.description || "",
          status: category.status ?? 1,
        });
      } catch (err) {
        console.error("Lỗi khi tải danh mục:", err);
        setError("Không thể tải dữ liệu danh mục.");
      } finally {
        setFetching(false);
      }
    }

    loadCategory();
  }, [categoryId]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await updateCategory(categoryId, formData);
      setSuccess("Cập nhật danh mục thành công.");
      router.push("/admin/categories");
    } catch (err) {
      console.error("Lỗi khi cập nhật danh mục:", err);
      const responseData = err?.response?.data;
      setError(responseData?.message || err.message || "Cập nhật danh mục thất bại.");
    } finally {
      setLoading(false);
    }
  }

  if (fetching) {
    return <div className="p-6 text-gray-500">Đang tải dữ liệu danh mục...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Sửa Danh Mục</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow">
        {error && <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {success && <div className="rounded border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-700">{success}</div>}

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">Tên danh mục</label>
            <input
              name="category_name"
              value={formData.category_name}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 px-4 py-2 text-sm"
              placeholder="Nhập tên danh mục"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Slug</label>
            <input
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 px-4 py-2 text-sm"
              placeholder="slug-danh-muc"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold">Mô tả</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 px-4 py-2 text-sm"
              rows={4}
              placeholder="Mô tả danh mục"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Trạng thái</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 bg-white px-4 py-2 text-sm"
            >
              <option value={1}>Hiển thị</option>
              <option value={0}>Ẩn</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {loading ? "Đang lưu..." : "Cập nhật danh mục"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/categories")}
            className="rounded border border-slate-300 px-5 py-2 text-sm text-slate-700 hover:bg-slate-50"
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}
