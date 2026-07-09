import axios from "axios";

import API_CONFIG from "@/config/api";
const axiosClient = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    headers: API_CONFIG.HEADERS,
    timeout: API_CONFIG.TIMEOUT,
});

axiosClient.interceptors.request.use(
    (config) => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            if (token) {
                config.headers = config.headers || {};
                config.headers.Authorization = `Bearer ${token}`;
            }
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Dev: log failed requests with full details to help diagnose 404s
axiosClient.interceptors.response.use(
    (res) => res,
    (error) => {
        try {
            const cfg = error.config || {};
            const fullUrl = (() => {
                try {
                    return axiosClient.getUri(cfg);
                } catch (e) {
                    return (axiosClient.defaults?.baseURL || "") + (cfg.url || "");
                }
            })();

            console.log("[axiosClient] request error", {
                fullUrl,
                method: cfg.method,
                headers: cfg.headers,
                data: cfg.data,
                responseStatus: error.response?.status,
                responseData: error.response?.data,
            });
        } catch (logErr) {
            console.log("[axiosClient] error logging failed", logErr);
        }

        return Promise.reject(error);
    }
);

export default axiosClient;