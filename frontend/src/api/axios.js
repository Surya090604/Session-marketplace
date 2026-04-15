import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  // ❌ DO NOT attach token for login
  if (token && !config.url.includes("auth/oauth")) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;