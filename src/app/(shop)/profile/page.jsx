"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { getAuthUser, updateMe } from "@/services/authServices";

export default function ProfilePage() {
  const router = useRouter();
  const { user, setUser } = useAuth();

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    address: "",
    birthday: "",
    gender: "",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const displayName = useMemo(() => {
    return (
      user?.name ||
      user?.username ||
      user?.email ||
      user?.users_name ||
      user?.data?.name ||
      user?.data?.username ||
      user?.data?.email ||
      user?.data?.users_name ||
      "Tài khoản"
    );
  }, [user]);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
      setLoading(false);
      return;
    }

    const storedUser = localStorage.getItem("user");
    const currentUser = storedUser ? JSON.parse(storedUser) : user;

    setForm({
      name: currentUser?.name || "",
      username: currentUser?.username || "",
      email: currentUser?.email || "",
      phone: currentUser?.phone || "",
      address: currentUser?.address || "",
      birthday: currentUser?.birthday ? String(currentUser.birthday).split("T")[0] : "",
      gender: currentUser?.gender ?? "",
    });
    setLoading(false);
  }, [router, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const storedUser = localStorage.getItem("user");
      const currentUser = storedUser ? JSON.parse(storedUser) : user;

      const payload = {
        name: form.name,
        username: form.username,
        email: form.email,
        phone: form.phone,
        address: form.address,
        birthday: form.birthday,
        gender: form.gender,
      };

      const res = await updateMe(payload);
      const authUser = getAuthUser(res);
      const updatedUser = authUser || res?.data || res || { ...currentUser, ...payload };

      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setMessage("Cập nhật thông tin thành công.");
    } catch (error) {
      console.error("Lỗi cập nhật người dùng:", error.response?.data || error.message || error);
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Cập nhật thất bại. Vui lòng thử lại."
      );
    } finally {
      setSaving(false);
    }
  };

  // Temporary dev helper: probe common user update endpoints (PUT/PATCH)
  const probeUserEndpoints = async () => {
    try {
      const storedUser = localStorage.getItem("user");
      const currentUser = storedUser ? JSON.parse(storedUser) : user;
      const userId = currentUser?.id || currentUser?.user?.id || currentUser?.data?.id;
      if (!userId) {
        console.log("probe: no user id available");
        return;
      }

      const payload = {
        name: form.name,
        username: form.username,
        email: form.email,
        phone: form.phone,
        address: form.address,
        birthday: form.birthday,
        gender: form.gender,
      };

      // expanded candidate endpoints to probe common API patterns
      const candidates = [
        `/users/${userId}`,
        `/user/${userId}`,
        `/users/me`,
        `/user/me`,
        "/profile",
        "/profile/update",
        "/account",
        "/account/update",
        "/auth/user",
        "/auth/me",
        "/me",
        `/users/${userId}/update`,
        `/profiles/${userId}`,
        "/profiles/me",
        `/customers/${userId}`,
        "/customers/me",
        "/users/update",
        "/user/update",
      ];

      for (const url of candidates) {
        // Try PUT
        try {
          console.log("probe: trying PUT", url);
          const r = await axiosClient.put(url, payload);
          console.log("probe: PUT succeeded", url, r.status, r.data);
          return;
        } catch (e) {
          console.log("probe: PUT ->", url, e?.response?.status || e.message);
        }

        // Try PATCH
        try {
          console.log("probe: trying PATCH", url);
          const r2 = await axiosClient.patch(url, payload);
          console.log("probe: PATCH succeeded", url, r2.status, r2.data);
          return;
        } catch (e) {
          console.log("probe: PATCH ->", url, e?.response?.status || e.message);
        }

        // Try POST (some APIs accept POST for updates)
        try {
          console.log("probe: trying POST", url);
          const r3 = await axiosClient.post(url, payload);
          console.log("probe: POST succeeded", url, r3.status, r3.data);
          return;
        } catch (e) {
          console.log("probe: POST ->", url, e?.response?.status || e.message);
        }
      }

      console.log("probe: no endpoints succeeded");
    } catch (err) {
      console.error("probe error", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">Đang tải thông tin...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Hồ sơ cá nhân</p>
            <h1 className="text-2xl font-bold text-slate-800">{displayName}</h1>
            <p className="mt-2 text-sm text-slate-500">Bạn có thể chỉnh sửa thông tin cá nhân tại đây.</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
          >
            Quay lại cửa hàng
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-semibold text-white">
                {displayName?.charAt(0)?.toUpperCase() || "U"}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-800">Thông tin tài khoản</h2>
                <p className="text-sm text-slate-500">Cập nhật thông tin để giao dịch thuận tiện hơn.</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Họ và tên
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Username
                <input
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Email
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Số điện thoại
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700 md:col-span-2">
                Địa chỉ
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Ngày sinh
                <input
                  type="date"
                  name="birthday"
                  value={form.birthday}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Giới tính
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                >
                  <option value="">Chọn giới tính</option>
                  <option value="1">Nam</option>
                  <option value="0">Nữ</option>
                </select>
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
              >
                {saving ? "Đang lưu..." : "Lưu thay đổi"}
              </button>
              {process.env.NODE_ENV !== "production" ? (
                <button
                  type="button"
                  onClick={probeUserEndpoints}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-600"
                >
                  Debug endpoints
                </button>
              ) : null}
              <Link
                href="/"
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
              >
                Hủy
              </Link>
            </div>

            {message ? (
              <p className={`mt-4 text-sm ${message.includes("thành công") ? "text-green-600" : "text-red-600"}`}>
                {message}
              </p>
            ) : null}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-semibold text-slate-800">Tài khoản của bạn</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>• Tên hiển thị: <span className="font-semibold text-slate-800">{displayName}</span></li>
              <li>• Email: <span className="font-semibold text-slate-800">{form.email || "Chưa cập nhật"}</span></li>
              <li>• Số điện thoại: <span className="font-semibold text-slate-800">{form.phone || "Chưa cập nhật"}</span></li>
              <li>• Địa chỉ: <span className="font-semibold text-slate-800">{form.address || "Chưa cập nhật"}</span></li>
            </ul>
          </div>
        </form>
      </div>
    </div>
  );
}
