"use client";
import Link from "next/link";
import { register } from "@/services/authServices";
import { useEffect, useState } from "react";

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
        avatar: null,
    });

    const [status,setstatus]=useState(null)

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        setForm({
            ...form,
            [name]: files ? files[0] : value,
        });
    };


    const handleSubmit = async (e) => {
            e.preventDefault();
            console.log(form)
        const res= await register(form)
            setForm({
            name: "",
            username: "",
            email: "",
            password: "",
            phone: "",
            address: "",
            birthday: "",
            gender: "",
            avatar: null,
        });

        if (res)
            console.log(res)

    }
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-2xl p-8 bg-white shadow-lg rounded-xl">
                <h2 className="mb-8 text-2xl font-bold text-center text-indigo-600">
                    Đăng ký thành viên
                </h2>

                <form method="POST" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Họ và tên"
                            onChange={handleChange}
                            value={form.name}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            onChange={handleChange}
                            value={form.username}

                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            onChange={handleChange}
                            value={form.email}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Mật khẩu"
                            onChange={handleChange}
                            value={form.password}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Số điện thoại"
                            onChange={handleChange}
                            value={form.phone}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="text"
                            name="address"
                            placeholder="Địa chỉ"
                            onChange={handleChange}
                            value={form.address}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="date"
                            name="birthday"
                            onChange={handleChange}
                            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <div className="flex items-center gap-5 px-3 py-2 border rounded-md">
                            <label className="flex items-center gap-1">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="1"
                                    onChange={handleChange}
                                />
                                Nam
                            </label>

                            <label className="flex items-center gap-1">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="0"
                                    onChange={handleChange}
                                />
                                Nữ
                            </label>
                        </div>
                    </div>

                    <div className="mt-4">
                        <input
                            type="file"
                            name="avatar"
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>

                    <div className="flex justify-center mt-8">
                        <button
                            type="submit"
                            className="px-20 py-2 font-semibold text-gray-700 bg-white border rounded-lg hover:bg-indigo-600 hover:text-white transition"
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