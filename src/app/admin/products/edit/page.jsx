"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getCategories } from "@/services/categoryServices";
import { getProductById, updateProduct } from "@/services/productServices";

export default function AdminProductEditPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams?.get("id");

  const [childCategories, setChildCategories] = useState([]);
  const [formData, setFormData] = useState({
    product_name: "",
    slug: "",
    price: "",
    sale_price: "",
    image: null,
    status: 1,
    category_id: "",
    brand_id: 1,
    qty: 1,
    is_on_sale: 0,
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadData() {
      if (!productId) {
        setError("Không tìm thấy ID sản phẩm.");
        setFetching(false);
        return;
      }

      try {
        const categories = await getCategories();
        const childList = (categories || []).filter((category) => Number(category.parent_id) !== 0);
        setChildCategories(childList);

        const product = await getProductById(productId);
        if (!product) {
          throw new Error("Không tìm thấy thông tin sản phẩm.");
        }
        setFormData({
          product_name: product.product_name || product.name || "",
          slug: product.slug || "",
          price: product.price ?? "",
          sale_price: product.sale_price ?? "",
          image: null,
          status: product.status ?? 1,
          category_id: product.cat_id || product.category_id || "",
          brand_id: product.brand_id ?? 1,
          qty: product.qty ?? 1,
          is_on_sale: product.is_on_sale ?? (product.sale_price ? 1 : 0),
          description: product.description || "",
        });
      } catch (err) {
        console.error("Lỗi khi lấy dữ liệu sản phẩm:", err);
        setError("Không thể tải thông tin sản phẩm.");
      } finally {
        setFetching(false);
      }
    }

    loadData();
  }, [productId]);

  function handleChange(event) {
    const { name, value, files } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!productId) {
      setError("ID sản phẩm không hợp lệ.");
      return;
    }

    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("product_name", formData.product_name);
      payload.append("name", formData.product_name);
      payload.append("slug", formData.slug);
      payload.append("price", formData.price);
      payload.append("sale_price", formData.sale_price || 0);
      payload.append("is_on_sale", Number(formData.sale_price) > 0 ? 1 : 0);
      payload.append("status", formData.status);
      payload.append("cat_id", formData.category_id);
      payload.append("category_id", formData.category_id);
      payload.append("categoryId", formData.category_id);
      payload.append("brand_id", formData.brand_id);
      payload.append("qty", formData.qty);
      payload.append("description", formData.description || "");
      payload.append("_method", "PUT");
      if (formData.image) {
        payload.append("image", formData.image, formData.image.name);
      }

      await updateProduct(productId, payload);
      setSuccess("Cập nhật sản phẩm thành công.");
      router.push("/admin/products");
    } catch (err) {
      console.error("Lỗi khi cập nhật sản phẩm:", err);
      const responseData = err?.response?.data;
      if (responseData?.errors) {
        setError(Object.values(responseData.errors).flat().join(" \n") || responseData.message);
      } else if (responseData) {
        setError(responseData.message || JSON.stringify(responseData));
      } else {
        setError(err?.message || "Cập nhật sản phẩm thất bại.");
      }
    } finally {
      setLoading(false);
    }
  }

  if (fetching) {
    return <div className="p-6 text-gray-500">Đang tải dữ liệu sản phẩm...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Sửa Sản Phẩm</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6 bg-white p-6 rounded-lg shadow">
        {error && <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        {success && <div className="rounded border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-700">{success}</div>}

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">Tên sản phẩm</label>
            <input
              name="product_name"
              value={formData.product_name}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 px-4 py-2 text-sm"
              placeholder="Nhập tên sản phẩm"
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
              placeholder="slug-san-pham"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Giá</label>
            <input
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 px-4 py-2 text-sm"
              placeholder="0"
              type="number"
              min="0"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Giá sale</label>
            <input
              name="sale_price"
              value={formData.sale_price}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 px-4 py-2 text-sm"
              placeholder="0"
              type="number"
              min="0"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold">Danh mục con</label>
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 bg-white px-4 py-2 text-sm"
              required
              disabled={!childCategories.length}
            >
              <option value="">Chọn danh mục con</option>
              {childCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.category_name || category.name || category.slug}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold">Hình ảnh mới (nếu muốn thay)</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="w-full rounded border border-slate-300 px-4 py-2 text-sm"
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
              placeholder="Mô tả ngắn sản phẩm"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Số lượng</label>
            <input
              name="qty"
              value={formData.qty}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 px-4 py-2 text-sm"
              type="number"
              min="1"
              required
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
            {loading ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/products")}
            className="rounded border border-slate-300 px-5 py-2 text-sm text-slate-700 hover:bg-slate-50"
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}
