import axios from "axios";
import { message } from "antd";

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:5000" });

API.interceptors.request.use((c) => {
  const u = JSON.parse(localStorage.getItem("user") || "null");
  if (u?.token) c.headers.Authorization = `Bearer ${u.token}`;
  return c;
});

API.interceptors.response.use((r) => r, (e) => {
  const status = e.response?.status;
  if (status === 401 && localStorage.getItem("user")) {
    localStorage.removeItem("user");
    window.location.assign("/login");
  }
  // batas paket atau hak akses: tampilkan alasannya
  if ((status === 402 || status === 403) && localStorage.getItem("user")) {
    message.warning({ content: e.response.data?.error, key: "akses" });
  }
  return Promise.reject(e);
});

export default API;
