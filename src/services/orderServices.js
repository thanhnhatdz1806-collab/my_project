import axiosClient from "@/lib/axiosClient";

const PENDING_ORDERS_KEY = "shop_pending_orders";

function getPendingOrders() {
  if (typeof window === "undefined") return [];

  try {
    return JSON.parse(localStorage.getItem(PENDING_ORDERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function savePendingOrder(payload) {
  if (typeof window === "undefined") return null;

  const pendingOrders = getPendingOrders();
  const order = {
    id: `local-${Date.now()}`,
    created_at: new Date().toISOString(),
    status: "pending",
    ...payload,
  };

  pendingOrders.unshift(order);
  localStorage.setItem(PENDING_ORDERS_KEY, JSON.stringify(pendingOrders));
  return order;
}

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

export async function createOrder(payload) {
  const candidateEndpoints = ["/orders", "/orders/create", "/orders/store", "/checkout"];
  let lastError = null;

  for (const endpoint of candidateEndpoints) {
    try {
      const res = await axiosClient.post(endpoint, payload);
      return { success: true, data: res.data, fallback: false, endpoint };
    } catch (error) {
      const status = error?.response?.status;

      if (status && [404, 405, 422].includes(status)) {
        lastError = error;
        continue;
      }

      if (status && status >= 500) {
        lastError = error;
        continue;
      }

      throw error;
    }
  }

  const fallbackOrder = savePendingOrder(payload);
  return {
    success: true,
    data: fallbackOrder,
    fallback: true,
    endpoint: null,
    message: "Đặt hàng đã được ghi nhận tạm thời trên thiết bị vì API đặt hàng hiện không khả dụng.",
  };
}