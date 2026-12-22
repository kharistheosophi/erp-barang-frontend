import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Form, Input, Button, Card, message } from "antd";
import API from "../services/api";

export default function Login() {
  const nav = useNavigate();
  const daftar = useLocation().pathname === "/register";
  const [loading, setLoading] = useState(false);
  const submit = async (v) => {
    setLoading(true);
    try {
      const res = await API.post(daftar ? "/register" : "/login", v);
      if (daftar) { message.success("Akun dibuat, silakan masuk"); nav("/login"); }
      else { localStorage.setItem("user", JSON.stringify(res.data.data)); nav("/dashboard"); }
    } catch (e) { message.error(e.response?.data?.error || "Server tidak bisa dihubungi"); }
    finally { setLoading(false); }
  };
  const field = (name, label, El = Input) => (
    <Form.Item name={name} label={label} rules={[{ required: true, message: `${label} wajib diisi` }]}><El size="large" /></Form.Item>
  );
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#4571e8", padding: 16 }}>
      <Card style={{ width: "100%", maxWidth: 400 }}>
        <h2>{daftar ? "Daftar toko Anda" : "Masuk ke Aspytheo"}</h2>
        <Form layout="vertical" onFinish={submit}>
          {daftar && <>{field("toko", "Nama toko bangunan")}{field("nama", "Nama Anda")}</>}
          {field("username", "Username")}
          {field("password", "Password", Input.Password)}
          <Button type="primary" htmlType="submit" size="large" block loading={loading}>{daftar ? "Daftar" : "Masuk"}</Button>
        </Form>
        <p><Link to={daftar ? "/login" : "/register"}>{daftar ? "Sudah punya akun? Masuk" : "Belum punya akun? Daftar"}</Link></p>
      </Card>
    </div>
  );
}
