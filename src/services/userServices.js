import axiosClient from "@/lib/axiosClient";

export async function getUsers() {
  try {
    const res = await axiosClient.get("/users");
    return res.data;
  } catch (error) {
    console.error("Lỗi không lấy được thành viên", error);
    throw error;
  }
}

export async function getUsersByPageSize(params = {}) {
  try {
    const res = await axiosClient.get("/usersByPageSize", {
      params,
    });
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy danh sách người dùng:", error);
    throw error;
  }
}

export async function updateUser(data) {
  const isFormData = data instanceof FormData;

  const config = isFormData
    ? {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    : {};

  try {
    const res = await axiosClient.put("/auth/me", data, config);
    return res.data;
  } catch (error) {
    console.error("Lỗi cập nhật người dùng:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });

    throw error;
  }
}