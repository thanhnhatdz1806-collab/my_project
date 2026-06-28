import axiosClient from "@/lib/axiosClient";
export async function getCategories() {
  try {
    const res = await axiosClient.get("/categories");
    return res.data;
  } catch (error) {
    console.error("Lỗi không lấy được danh mục", error);
    throw error;
  }
}

export async function getCategoriesByPageSize(params = {}) {
  const res = await axiosClient.get("/categoriesByPageSize", { params });
  return res.data;
}

export async function getParentCategories() {
  const res = await axiosClient.get("/parentCategories");
  return res.data;
}

export async function getChildCategories(parentId) {
  const res = await axiosClient.get(`/childCategories/${parentId}`);
  return res.data;
}