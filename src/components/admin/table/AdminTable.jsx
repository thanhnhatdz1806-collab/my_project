"use client";
import Link from "next/link";
import {formatCurrency} from "@/utils/Currency";
import Image from "next/image";
const IMAGE_BASE_URL=process.env.NEXT_PUBLIC_IMAGE_URL ?? "http://127.0.0.1:8000/storage"; 
export function AdminTable({ products, onDeleteProduct }) {
  return(
        <table className="w-full text-left text-sm border-collapse">
      <thead>
        <tr className="bg-slate-50 text-slate-400 font-semibold border-b border-slate-100">
          <th className="py-3.5 px-6 text-center">Hình</th>
          <th className="py-3.5 px-6">ID</th>
          <th className="py-3.5 px-6">Tên Sản Phẩm</th>
          <th className="py-3.5 px-6">Slug Sản Phẩm</th>
          <th className="py-3.5 px-6">Giá Sản Phẩm</th>
          <th className="py-3.5 px-6 text-center">Trạng Thái</th>
          <th className="py-3.5 px-6 text-center">Thao Tác</th>

       
        </tr>
      </thead>

     <tbody className="divide-y divide-slate-100 text-slate-700">
  {products?.map((p) => {
    const imageUrl = p.image
      ? (p.image.startsWith("http")
          ? p.image
          : `${IMAGE_BASE_URL}/${p.image}`)
      : "/images/placeholder.png";
      console.log(imageUrl);

    return (
      <tr
        key={p.id}
        className="hover:bg-slate-50/50 transition-colors"
      >
        <td className="py-4 px-6">
          <Image
            src={imageUrl}
            alt={p.product_name}
            width={60}
            height={60}
            className="rounded object-cover"
            unoptimized
          />
        </td>

        <td className="py-4 px-6 font-bold">
          {p.id}
        </td>

        <td className="py-4 px-6">
          {p.product_name}
        </td>

        <td className="py-4 px-6 font-mono">
          {p.slug}
        </td>

        <td className="py-4 px-6">
          {formatCurrency(p.price)}
        </td>

        <td className="py-4 px-6 text-center">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
            {p.status == 1 ? "Hiển thị" : "Ẩn"}
          </span>
        </td>

        <td className="py-4 px-6 text-center flex items-center justify-center gap-3">
          <Link
            href={`/admin/products/edit?id=${p.id}`}
            className="text-orange-600 hover:underline"
          >
            Sửa
          </Link>
          {onDeleteProduct ? (
            <button
              type="button"
              onClick={() => onDeleteProduct(p.id)}
              className="text-red-600 hover:underline"
            >
              Xóa
            </button>
          ) : null}
        </td>
      </tr>
    );
  })}
</tbody>
    </table>


  )

  
}

export function AdminTableCategory({ categories, onEditCategory, onDeleteCategory }) {
  return (
    <table className="w-full text-left text-sm border-collapse">
      <thead>
        <tr className="bg-slate-50 text-slate-400 font-semibold border-b border-slate-100">
          <th className="py-3.5 px-6">ID</th>
          <th className="py-3.5 px-6">Tên Danh Mục</th>
          <th className="py-3.5 px-6">Slug Danh Mục</th>
          <th className="py-3.5 px-6">Mô Tả Danh Mục</th>
          <th className="py-3.5 px-6 text-center">Số Sản Phẩm</th>
          <th className="py-3.5 px-6 text-center">Trạng Thái</th>
          <th className="py-3.5 px-6 text-center">Thao Tác</th>
        </tr>
      </thead>

      <tbody className="divide-y divide-slate-100 text-slate-700">
        {categories?.map((c) => (
          <tr
            key={c.id}
            className="hover:bg-slate-50/50 transition-colors"
          >
             <td className="py-4 px-6 font-bold text-slate-900">
              {c.id}
            </td>
            <td className="py-4 px-6 font-bold text-slate-900">
              {c.category_name}
            </td>

            <td className="py-4 px-6 font-mono text-slate-500 font-semibold">
              {c.slug}
            </td>

            <td className="py-4 px-6 text-slate-600 max-w-sm truncate">
              {c.description}
            </td>

            <td className="py-4 px-6 text-center font-bold font-mono text-slate-900">
              {c.count || 0} sản phẩm
            </td>

            <td className="py-4 px-6 text-center">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                {c.status == 1 ? "Hiển thị" : "Ẩn"}
              </span>
            </td>
            <td className="py-4 px-6 text-center flex items-center justify-center gap-3">
              {onEditCategory ? (
                <button
                  type="button"
                  onClick={() => onEditCategory(c.id)}
                  className="text-orange-600 hover:underline"
                >
                  Sửa
                </button>
              ) : null}
              {onDeleteCategory ? (
                <button
                  type="button"
                  onClick={() => onDeleteCategory(c.id)}
                  className="text-red-600 hover:underline"
                >
                  Xóa
                </button>
              ) : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function AdminTableUser({ users }) {
    return (
    <table className="w-full text-left text-sm border-collapse">
      <thead>
        <tr className="bg-slate-50 text-slate-400 font-semibold border-b border-slate-100">
          <th className="py-3.5 px-6">Tên Thành Viên</th>
          <th className="py-3.5 px-6">email</th>
          <th className="py-3.5 px-6">Số Điện Thoại</th>
          <th className="py-3.5 px-6 text-center">Địa Chỉ </th>
          <th className="py-3.5 px-6 text-center">Vai Trò</th>
        </tr>
      </thead>

      <tbody className="divide-y divide-slate-100 text-slate-700">
        {users?.map((u) => (
          <tr
            key={u.id}
            className="hover:bg-slate-50/50 transition-colors"
          >
            <td className="py-4 px-6 font-bold text-slate-900">
              {u.name || u.username || u.users_name || u.email || `ID ${u.id}`} 
            </td>

            <td className="py-4 px-6 font-mono text-slate-500 font-semibold">
              {u.email}
            </td>

            <td className="py-4 px-6 text-slate-600 max-w-sm truncate">
              {u.phone}
            </td>

            <td className="py-4 px-6 text-center font-bold font-mono text-slate-900">
              {u.address || "Chưa có"}
            </td>

              <td className="py-4 px-6 text-center font-bold font-mono text-slate-900">
              {u.role == 1 ? "Admin" : "Khách Hàng"} 
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}


export function AdminTableOrders({ orders }) {
    return (
    <table className="w-full text-left text-sm border-collapse">
      <thead>
        <tr className="bg-slate-50 text-slate-400 font-semibold border-b border-slate-100">
          <th className="py-3.5 px-6">Khách hàng</th>
          <th className="py-3.5 px-6">Giá Tiền</th>
          <th className="py-3.5 px-6">Trạng Thái</th>
          <th className="py-3.5 px-6 text-center">Ngày Đặt</th>
        </tr>
      </thead>

      <tbody className="divide-y divide-slate-100 text-slate-700">
        {orders?.map((o) => (
          <tr
            key={o.id}
            className="hover:bg-slate-50/50 transition-colors"
          >
            <td className="py-4 px-6 font-bold text-slate-900">
              {o.user?.name || o.user?.username || o.user?.email || o.user?.users_name || `ID ${o.users_id}`}
            </td>

            <td className="py-4 px-6 font-mono text-slate-500 font-semibold">
              {o.total}
            </td>

            <td className="py-4 px-6 text-slate-600 max-w-sm truncate">
              {o.status == 1 ? "Đang xử lý" : o.status == 2 ? "Đang giao hàng" : "Đã giao hàng"}
            </td>

            <td className="py-4 px-6 text-center font-bold font-mono text-slate-900">
              {o.created_at}
            </td>

          </tr>
        ))}
      </tbody>
    </table>
  );
}