
import axios from "axios";

// Backend base URL
const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

// Create a reusable Axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
});

// Create a shortened URL
export async function createShortUrl(originalUrl) {
    const response = await api.post("/api/urls/shorten", {
        originalUrl,
    });

    return response.data.data;
}

// Retrieve all URLs with pagination
export async function getUrls(page = 1, limit = 10) {
    const response = await api.get("/api/urls", {
        params: {
            page,
            limit,
        },
    });

    return response.data;
}

// Retrieve details of an individual URL
export async function getUrlDetails(shortCode) {
    const response = await api.get(
        `/api/urls/${encodeURIComponent(shortCode)}/details`
    );

    return response.data.data;
}

// Delete a shortened URL
export async function deleteUrl(shortCode) {
    const response = await api.delete(
        `/api/urls/${encodeURIComponent(shortCode)}`
    );

    return response.data;
}

// Construct the public shortened URL
export function getShortUrl(shortCode) {
    return `${API_BASE_URL.replace(/\/$/, "")}/api/urls/${encodeURIComponent(shortCode)}`;
}

export default api;
