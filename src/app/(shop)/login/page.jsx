"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getAuthUser, login } from "@/services/authServices";
import { useAuth } from "@/context/AuthContext";

export default function Login() {
    const router = useRouter();
    const { setUser } = useAuth();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [errorMessage, setErrorMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Xóa thông báo lỗi khi người dùng nhập lại
        setErrorMessage("");
    };

    const getAuthUser = (payload) => {
        if (!payload || typeof payload !== "object") return null;

        const candidate =
            payload.user ||
            payload.data ||
            payload.attributes ||
            payload;

        if (candidate === payload) {
            if (payload.data && payload.data !== payload) {
                return getAuthUser(payload.data);
            }
            if (payload.user && payload.user !== payload) {
                return getAuthUser(payload.user);
            }
            if (payload.attributes && payload.attributes !== payload) {
                return getAuthUser(payload.attributes);
            }
        }

        if (
            candidate &&
            typeof candidate === "object" &&
            ("email" in candidate || "name" in candidate || "username" in candidate || "users_name" in candidate)
        ) {
            return candidate;
        }

        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setErrorMessage("");

        try {
            const res = await login({
                email: form.email,
                password: form.password,
            });

            // Store token from various API formats
            // Strapi returns `jwt`, some APIs return `token`, Laravel backend returns `access_token`.
            if (res.jwt) localStorage.setItem("token", res.jwt);
            else if (res.token) localStorage.setItem("token", res.token);
            else if (res.access_token) localStorage.setItem("token", res.access_token);
            else if (res.accessToken) localStorage.setItem("token", res.accessToken);

            const authUser = getAuthUser(res);

            if (authUser) {
                localStorage.setItem("user", JSON.stringify(authUser));
                setUser(authUser);
            }

            router.push("/");
        } catch (error) {
            console.log(error.response?.data);

            const message =
                error.response?.data?.error?.message ||
                error.response?.data?.message ||
                "Email hoặc mật khẩu không đúng. Vui lòng thử lại.";

            setErrorMessage(message);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg">
                <h2 className="mb-8 text-2xl font-bold text-center text-indigo-600">
                    Đăng nhập
                </h2>

                <form onSubmit={handleSubmit}>
                    <div className="space-y-5">
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Mật khẩu"
                            value={form.password}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />

                        {errorMessage && (
                            <p className="text-sm text-center text-red-600">
                                {errorMessage}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 mt-8 font-semibold text-white transition bg-indigo-600 rounded-lg hover:bg-indigo-700"
                    >
                        Đăng nhập
                    </button>

                    <p className="mt-5 text-center text-gray-600">
                        Chưa có tài khoản?{" "}
                        <Link
                            href="/register"
                            className="font-semibold text-blue-600 hover:underline"
                        >
                            Đăng ký
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}