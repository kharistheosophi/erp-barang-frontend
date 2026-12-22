import axios from "axios";
const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:5000" });
API.interceptors.request.use((c) => {
  const u = JSON.parse(localStorage.getItem("user") || "null");
  if (u?.token) c.headers.Authorization = `Bearer ${u.token}`;
  return c;
});
API.interceptors.response.use((r) => r, (e) => {
  if (e.response?.status === 401 && localStorage.getItem("user")) {
    localStorage.removeItem("user"); window.location.assign("/login");
  }
  return Promise.reject(e);
});
export default API;
