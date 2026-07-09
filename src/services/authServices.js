import axiosClient from "@/lib/axiosClient";

export async function register(data) {
    try {
        const response = await axiosClient.post("auth/local/register", data, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data;
    } catch (err) {
        throw err;
    }
}

export async function login(data) {
    const response = await axiosClient.post("auth/local", data);
    return response.data;
}

export async function updateMe(data) {
    const isFormData = data instanceof FormData;
    const config = isFormData
        ? {
              headers: {
                  "Content-Type": "multipart/form-data",
              },
          }
        : undefined;

    const response = await axiosClient.put("auth/me", data, config);
    return response.data;
}

export function getAuthUser(payload) {
    if (!payload || typeof payload !== "object") return null;

    const candidate = payload.user || payload.data || payload.attributes || payload;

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
}
