import axiosClient from "@/lib/axiosClient";
export async function getOrders() {
  try {
    const res = await axiosClient.get("/orders");
    return res.data;
  } catch (error) {
    console.error("Lỗi không lấy được ", error);
    throw error;
  }
}

export async function getOrdersByPageSize(params = {}) {
  const res = await axiosClient.get("/ordersByPageSize", { params });
  return res.data;
}