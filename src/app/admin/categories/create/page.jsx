"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createCategory } from "@/services/categoryServices";
import { getParentCategories } from "@/services/categoryServices";

export default function AdminCategoryCreatePage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    category_name: "",
    slug: "",
    description: "",
    parent_id: "",
    status: 1,
  });
  const [parents, setParents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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
      // send as FormData to match backends expecting multipart/form-data
      const payload = new FormData();
      // include keys even when empty so backend receives them (ConvertEmptyStringsToNull middleware will convert)
      Object.entries(formData || {}).forEach(([k, v]) => {
        if (v === undefined) return;
        payload.append(k, v === null ? "" : v);
      });
      // include image file if present
      if (formData.image instanceof File) payload.append('image', formData.image);
      // also include `name` for backend variants
      if (!payload.get('name') && payload.get('category_name')) {
        payload.append('name', payload.get('category_name'));
      }

      await createCategory(payload);
      setSuccess("Tạo danh mục thành công.");
      router.push("/admin/categories");
    } catch (err) {
      console.error("Lỗi khi tạo danh mục:", err);
      // prefer structured server error info when available
      const responseData = err?.response?.data;
      if (err?._allErrors) {
        setError(JSON.stringify(err._allErrors, null, 2));
      } else if (responseData) {
        setError(JSON.stringify(responseData, null, 2));
      } else {
        setError(err?.message || "Tạo danh mục thất bại.");
      }
    } finally {
      setLoading(false);
    }
  }

  function handleNameChange(event) {
    const value = event.target.value;
    setFormData((prev) => ({
      ...prev,
      category_name: value,
      slug: prev.slug || value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    }));
  }

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await getParentCategories();
        const data = res?.data ?? res ?? [];
        if (mounted) setParents(Array.isArray(data) ? data : data.data ?? []);
      } catch (err) {
        console.error('Failed to load parent categories', err);
      }
    })();
    return () => { mounted = false };
  }, []);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Thêm Danh Mục</h1>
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
              onChange={handleNameChange}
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
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Danh mục cha</label>
            <select
              name="parent_id"
              value={formData.parent_id}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 bg-white px-4 py-2 text-sm"
            >
              <option value="">-- Không có --</option>
              {parents.map((p) => (
                <option key={p.id} value={p.id}>{p.category_name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Ảnh</label>
            <input
              type="file"
              name="image"
              onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.files?.[0] ?? null }))}
              className="w-full text-sm"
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
            {loading ? "Đang lưu..." : "Lưu danh mục"}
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
