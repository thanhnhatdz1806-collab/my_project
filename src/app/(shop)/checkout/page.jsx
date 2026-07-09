"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { calculateTotals, clearCart, getCartItems } from "@/services/cartServices";
import { createOrder } from "@/services/orderServices";
import { formatCurrency } from "@/utils/Currency";
import { useAuth } from "@/context/AuthContext";

const INITIAL_FORM = {
  full_name: "",
  phone: "",
  address: "",
  note: "",
};

export default function Checkout() {
  const router = useRouter();
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const items = getCartItems();
    setCartItems(items);

    if (items.length === 0) {
      return;
    }

    if (user) {
      setForm((prev) => ({
        ...prev,
        full_name: user?.name || user?.username || user?.email || prev.full_name,
      }));
    }
  }, [user]);

  const totals = useMemo(() => calculateTotals(cartItems), [cartItems]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (cartItems.length === 0) {
      setMessage("Giỏ hàng của bạn đang trống.");
      return;
    }

    if (!form.full_name || !form.phone || !form.address) {
      setMessage("Vui lòng điền đầy đủ thông tin nhận hàng.");
      return;
    }

    setSubmitting(true);
    setMessage("");

    try {
      const payload = {
        customer_name: form.full_name,
        phone: form.phone,
        address: form.address,
        note: form.note,
        items: cartItems.map((item) => ({
          product_id: item.id,
          product_name: item.product_name,
          qty: item.qty,
          price: item.salePrice ?? item.price,
        })),
        subtotal: totals.subtotal,
        shipping_fee: totals.shipFee,
        total: totals.total,
      };

      const result = await createOrder(payload);
      clearCart();
      setCartItems([]);
      setForm(INITIAL_FORM);
      setMessage(result?.fallback ? result.message : "Đặt hàng thành công!");
      router.push("/products");
    } catch (error) {
      console.error("Checkout error", error);
      const serverMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message;

      setMessage(serverMessage || "Đặt hàng thất bại. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">Checkout</h1>
          <p className="mt-3 text-slate-500">Giỏ hàng của bạn đang trống. Hãy thêm sản phẩm trước khi thanh toán.</p>
          <Link href="/products" className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600">
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Checkout</p>
        <h1 className="text-3xl font-bold text-slate-900">Thông tin đặt hàng</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Họ và tên</label>
            <input
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              placeholder="Nhập họ tên"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Số điện thoại</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              placeholder="Nhập số điện thoại"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Địa chỉ nhận hàng</label>
            <textarea
              name="address"
              rows="4"
              value={form.address}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              placeholder="Nhập địa chỉ chi tiết"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Ghi chú</label>
            <textarea
              name="note"
              rows="3"
              value={form.note}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              placeholder="Ghi chú thêm (nếu có)"
            />
          </div>

          {message ? <p className="text-sm text-red-500">{message}</p> : null}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Đang xử lý..." : "Đặt hàng"}
          </button>
        </form>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Đơn hàng của bạn</h2>

          <div className="mt-5 space-y-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-sm text-slate-600">
                <span>{item.product_name} × {item.qty}</span>
                <span>{formatCurrency((item.salePrice ?? item.price ?? 0) * item.qty)}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-200 pt-4 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(totals.subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span className={totals.shipFee === 0 ? "font-semibold text-green-600" : ""}>
                {totals.shipFee === 0 ? "Free" : formatCurrency(totals.shipFee)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900">
              <span>Total</span>
              <span>{formatCurrency(totals.total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}