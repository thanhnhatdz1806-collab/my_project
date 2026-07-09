"use client";

import Link from "next/link";
import { useState } from "react";
import { register } from "@/services/authServices";

export default function Register() {
    const [form, setForm] = useState({
        name: "",
        username: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        birthday: "",
        gender: "",
        image: null,
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();

            formData.append("name", form.name);
            formData.append("username", form.username);
            formData.append("email", form.email);
            formData.append("password", form.password);
            formData.append("phone", form.phone);
            formData.append("address", form.address);
            formData.append("birthday", form.birthday);
            formData.append("gender", form.gender);

            if (form.image) {
                formData.append("image", form.image);
            }

            const res = await register(formData);

            console.log("Đăng ký thành công:", res);

            setForm({
                name: "",
                username: "",
                email: "",
                password: "",
                phone: "",
                address: "",
                birthday: "",
                gender: "",
                image: null,
            });

            e.target.reset();
        } catch (error) {
            console.log("Status:", error.response?.status);
            console.log("Lỗi:", error.response?.data);

            if (error.response?.data?.errors) {
                Object.entries(error.response.data.errors).forEach(([key, value]) => {
                    console.log(`${key}: ${value[0]}`);
                });
            }
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-2xl p-8 bg-white shadow-lg rounded-xl">
                <h2 className="mb-8 text-2xl font-bold text-center text-indigo-600">
                    Đăng ký thành viên
                </h2>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Họ và tên"
                            value={form.name}
                            onChange={handleChange}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={form.username}
                            onChange={handleChange}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Mật khẩu"
                            value={form.password}
                            onChange={handleChange}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Số điện thoại"
                            value={form.phone}
                            onChange={handleChange}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="text"
                            name="address"
                            placeholder="Địa chỉ"
                            value={form.address}
                            onChange={handleChange}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="date"
                            name="birthday"
                            value={form.birthday}
                            onChange={handleChange}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <div className="flex items-center gap-5 px-3 py-2 border rounded-md">
                            <label className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="1"
                                    checked={form.gender === "1"}
                                    onChange={handleChange}
                                />
                                Nam
                            </label>

                            <label className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="0"
                                    checked={form.gender === "0"}
                                    onChange={handleChange}
                                />
                                Nữ
                            </label>
                        </div>
                    </div>

                    <div className="mt-4">
                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>

                    <div className="flex justify-center mt-8">
                        <button
                            type="submit"
                            className="px-20 py-2 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
                        >
                            Đăng ký
                        </button>
                    </div>

                    <p className="mt-4 text-center text-gray-600">
                        Đã có tài khoản?{" "}
                        <Link
                            href="/login"
                            className="font-semibold text-blue-600 hover:underline"
                        >
                            Đăng nhập
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}