import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Form, Input, Button, message } from "antd";
import { UserOutlined, LockOutlined, ShopOutlined, IdcardOutlined, LeftOutlined } from "@ant-design/icons";
import API from "../services/api";

// Taruh foto toko bangunan di public/figma/login.jpg
const FOTO = "/figma/login.jpg";

function AuthForm({ daftar }) {
  const nav = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const values = Form.useWatch([], form) || {};
  const wajib = daftar ? ["toko", "nama", "username", "password"] : ["username", "password"];
  const lengkap = wajib.every((k) => values[k]);

  const submit = async (v) => {
    setLoading(true);
    try {
      const res = await API.post(daftar ? "/register" : "/login", v);
      if (daftar) {
        message.success("Akun dibuat, silakan masuk");
        nav("/login");
      } else {
        localStorage.setItem("user", JSON.stringify(res.data.data));
        nav("/dashboard");
      }
    } catch (e) {
      message.error(e.response?.data?.error || "Server tidak bisa dihubungi");
    } finally {
      setLoading(false);
    }
  };

  const field = (name, label, icon, placeholder, El = Input, min) => (
    <Form.Item name={name} label={label}
      rules={[{ required: true, message: `${label} wajib diisi` }, ...(min ? [{ min, message: `Minimal ${min} karakter` }] : [])]}>
      <El size="large" prefix={icon} placeholder={placeholder} />
    </Form.Item>
  );

  return (
    <Form form={form} layout="vertical" requiredMark={false} onFinish={submit}>
      {daftar && field("toko", "Nama Toko", <ShopOutlined />, "Contoh: TB Maju Jaya")}
      {daftar && field("nama", "Nama Anda", <IdcardOutlined />, "Masukkan nama lengkap")}
      {field("username", "Username", <UserOutlined />, "Masukkan username Anda")}
      {field("password", "Password", <LockOutlined />, "Masukkan password", Input.Password, daftar ? 8 : 0)}
      <Button className="go" htmlType="submit" block loading={loading} disabled={!lengkap}>
        {daftar ? "DAFTAR" : "LOGIN"}
      </Button>
    </Form>
  );
}

export default function Login() {
  const daftar = useLocation().pathname === "/register";
  return (
    <div className="au">
      <style>{css}</style>
      <div className="foto" />
      <main>
        <div className="blur" />
        <Link to="/" className="back" aria-label="Kembali ke halaman awal"><LeftOutlined /></Link>
        <div className="box">
          <div className="logo">Aspytheo</div>
          <h1>{daftar ? "Daftar" : "Login"}</h1>
          <p className="intro">
            {daftar
              ? "Buat akun toko Anda untuk mulai mengelola barang, stok, dan transaksi."
              : "Senang melihat Anda kembali. Masuk untuk mengelola stok, pembelian, dan penjualan toko Anda."}
          </p>
          <AuthForm key={daftar ? "r" : "l"} daftar={daftar} />
          <p className="alt">
            {daftar ? "Sudah punya akun?" : "Belum punya akun?"}
            <span />
            <Link to={daftar ? "/login" : "/register"}>{daftar ? "Masuk" : "Daftar Sekarang"}</Link>
          </p>
        </div>
      </main>
    </div>
  );
}

const css = `
.au{display:grid;grid-template-columns:1fr 1fr;min-height:100vh;color:#fff}
.au .foto{background:url(${FOTO}) center/cover,linear-gradient(160deg,#4671e6,#1f3270)}
.au main{position:relative;display:flex;align-items:center;justify-content:center;padding:32px 20px;overflow:hidden}
.au .blur{position:absolute;inset:-30px;background:linear-gradient(#1f327066,#1f327066),url(${FOTO}) center/cover,linear-gradient(160deg,#8fa9ee,#4a5f99);filter:blur(14px)}
.au .back{position:absolute;left:0;top:30px;width:72px;height:56px;display:grid;place-items:center;background:#4671e6;color:#fff;border-radius:0 28px 28px 0;font-size:18px;z-index:2}
.au .box{position:relative;width:100%;max-width:420px}
.au .logo{text-align:center;font-weight:800;font-size:26px}
.au h1{text-align:center;font-size:34px;margin:4px 0 16px;color:#fff;text-shadow:0 2px 6px #0004}
.au .intro{text-align:center;margin:0 auto 32px;max-width:360px}
.au .ant-form-item-label>label{color:#fff}
.au .ant-input-affix-wrapper{border-radius:30px;padding:12px 18px;background:#f5f8fb;gap:8px}
.au .ant-input-affix-wrapper input{background:transparent;color:#27365f}
.au .ant-input-prefix,.au .ant-input-suffix{color:#8a94a6}
.au .ant-form-item-explain-error{color:#ffd0d0}
.au .go.ant-btn{height:56px;border:0;border-radius:30px;background:#4671e6;color:#fff;font-weight:700;font-size:17px}
.au .go.ant-btn:disabled{background:#bdbdbd;color:#fff}
.au .alt{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:28px}
.au .alt span{width:1px;height:16px;background:#fff8}
.au .alt a{color:#fff;font-weight:700;text-decoration:underline}
@media(max-width:800px){.au{grid-template-columns:1fr}.au .foto{display:none}}
`;