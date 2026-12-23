import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard/dashboard";
import Barang from "./pages/Barang";
import MutasiStok from "./pages/mutasi";
import Pembelian from "./pages/pembelian";
import Supplier from "./pages/Supplier";
import Gudang from "./pages/Gudang";
import StokGudang from "./pages/StokGudang";
import Pelanggan from "./pages/Pelanggan";
import PenjualanFaktur from "./pages/PenjualanFaktur";
import Modul from "./pages/Modul";
import PaketSaya from "./pages/PaketSaya";
import Pengguna from "./pages/Pengguna";
import Admin from "./pages/Admin";
import MainLayout from "./layout/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Login />} />
        <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="barang" element={<Barang />} />
          <Route path="supplier" element={<Supplier />} />
          <Route path="pelanggan" element={<Pelanggan />} />
          <Route path="gudang" element={<Gudang />} />
          <Route path="pembelian" element={<Pembelian />} />
          <Route path="penjualan" element={<PenjualanFaktur />} />
          <Route path="mutasi" element={<MutasiStok />} />
          <Route path="stok-gudang" element={<StokGudang />} />
          <Route path="modul/:nama" element={<Modul />} />
          <Route path="paket" element={<PaketSaya />} />
          <Route path="users" element={<Pengguna />} />
          <Route path="admin" element={<Admin />} />
        </Route>
        <Route path="*" element={<h2>404 | Halaman tidak ditemukan</h2>} />
      </Routes>
    </BrowserRouter>
  );
}
