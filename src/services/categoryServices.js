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

export async function getCategoryById(id) {
  try {
    const res = await axiosClient.get(`/categories/${id}`);
    const payload = res.data;
    return payload?.data ?? payload?.category ?? payload;
  } catch (error) {
    if (error.response?.status === 405) {
      const fallback = await getCategories();
      const categories = Array.isArray(fallback)
        ? fallback
        : fallback?.data ?? fallback?.categories ?? [];
      return categories.find((category) => String(category.id) === String(id));
    }
    throw error;
  }
}

export async function createCategory(data) {
  // Try multiple approaches/endpoints to handle varying backend contracts.
  const endpoints = ['/categories', '/category', '/categories/create', '/createCategory'];
  const payload = {
    ...data,
    name: data?.category_name || data?.name,
    parent_id: data?.parent_id ?? null,
    status: data?.status ?? 1,
  };

  // Helper to attempt a POST with specified body (body can be object or FormData)
  async function tryPost(url, body) {
    try {
      const res = await axiosClient.post(url, body);
      return res.data;
    } catch (err) {
      // attach url info to error for debugging
      err._attempt = { url, bodyPreview: body instanceof FormData ? Object.fromEntries(body.entries()) : body };
      throw err;
    }
  }

  // If caller already provided FormData, try it against endpoints first
  const isForm = data instanceof FormData;
  const attempts = [];

  if (isForm) {
    for (const ep of endpoints) attempts.push(() => tryPost(ep, data));
    // also try PUT on these endpoints if POST not supported
    for (const ep of endpoints) attempts.push(async () => {
      try {
        const res = await axiosClient.put(ep, data);
        return res.data;
      } catch (err) {
        err._attempt = { url: ep, method: 'PUT', bodyPreview: data instanceof FormData ? Object.fromEntries(data.entries()) : data };
        throw err;
      }
    });
  } else {
    // Prefer JSON first
    for (const ep of endpoints) attempts.push(() => tryPost(ep, payload));
    // then try FormData fallback (include keys even when empty string/null so backend sees them)
    const form = new FormData();
    Object.entries(payload || {}).forEach(([k, v]) => {
      if (v === undefined) return;
      // For FormData, append empty string for null so Laravel's ConvertEmptyStringsToNull middleware converts it to null
      form.append(k, v === null ? "" : String(v));
    });
    for (const ep of endpoints) attempts.push(() => tryPost(ep, form));
    // finally try PUT with JSON and FormData as a last resort
    for (const ep of endpoints) attempts.push(async () => {
      try {
        const res = await axiosClient.put(ep, payload);
        return res.data;
      } catch (err) {
        err._attempt = { url: ep, method: 'PUT', bodyPreview: payload };
        throw err;
      }
    });
    for (const ep of endpoints) attempts.push(async () => {
      try {
        const res = await axiosClient.put(ep, form);
        return res.data;
      } catch (err) {
        err._attempt = { url: ep, method: 'PUT', bodyPreview: Object.fromEntries(form.entries()) };
        throw err;
      }
    });
  }

  const errors = [];
  for (const attempt of attempts) {
    try {
      return await attempt();
    } catch (err) {
      // log each failure with as much detail as possible
      try {
        const info = {
          url: err._attempt?.url ?? err._attempt?.url,
          status: err?.response?.status ?? null,
          message: err?.message ?? null,
          stack: err?.stack ?? null,
          responseData: err?.response?.data ?? null,
          config: err?.config ?? null,
          request: err?.request ?? null,
          bodyPreview: err._attempt?.bodyPreview ?? null,
        };
        console.error('[createCategory] attempt failed', info);
      } catch (logErr) {
        console.error('[createCategory] logging failed', logErr);
      }
      errors.push(err);
    }
  }

  // If we get here, all attempts failed — throw the last error with collected info
  const last = errors[errors.length - 1];
  last._allErrors = errors.map((e) => ({ url: e._attempt?.url, status: e.response?.status, responseData: e.response?.data }));
  throw last;
}

export async function updateCategory(id, data) {
  const res = await axiosClient.put(`/categories/${id}`, data);
  return res.data;
}

export async function deleteCategory(id) {
  const res = await axiosClient.delete(`/categories/${id}`);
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