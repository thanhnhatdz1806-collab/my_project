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
  const res = await axiosClient.get("/usersByPageSize", { params });
  return res.data;
}