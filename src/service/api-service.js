import axios from "axios";

const api = axios.create({
  baseURL: "https://api.freeapi.app/api/v1",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: false,
});

// Add a request interceptor to include the bearer token if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default class ApiService {
  static async request(method, endpoint, data = null, params = null) {
    try {
      const response = await api({
        method,
        url: endpoint,
        data,
        params,
      });
      return { error: null, value: response.data };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Something went wrong";
      return { error: errorMessage, value: null };
    }
  }

  static get(endpoint, params = null) {
    return this.request("GET", endpoint, null, params);
  }

  static post(endpoint, data = null) {
    return this.request("POST", endpoint, data);
  }

  static put(endpoint, data = null) {
    return this.request("PUT", endpoint, data);
  }

  static patch(endpoint, data = null) {
    return this.request("PATCH", endpoint, data);
  }

  static delete(endpoint) {
    return this.request("DELETE", endpoint);
  }
}
