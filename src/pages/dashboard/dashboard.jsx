import { useEffect, useState } from "react";
import { Row, Col, Card, Statistic, Table, Alert, Spin, message } from "antd";
import { DollarCircleOutlined, SwapOutlined, FileTextOutlined } from "@ant-design/icons";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from "recharts";
import WelcomeUser from "../../components/WelcomeUser";
import API from "../../services/api";

const rupiah = (v) => `Rp ${Number(v || 0).toLocaleString("id-ID")}`;
const singkat = (v) => new Intl.NumberFormat("id-ID", { notation: "compact" }).format(v);

export default function Dashboard() {
  const [d, setD] = useState(null);
  const [gagal, setGagal] = useState(false);

  useEffect(() => {
    API.get("/dashboard/")
      .then((r) => setD(r.data.data))
      .catch(() => { setGagal(true); message.error("Gagal memuat dashboard"); });
  }, []);

  if (gagal) return <Alert type="error" message="Data dashboard tidak bisa dimuat" />;
  if (!d) return <Spin size="large" style={{ display: "block", marginTop: 80 }} />;

  const stats = [
    ["Penjualan Bulan Ini", d.penjualan_bulan_ini, <DollarCircleOutlined />, "#FFFBE6", "#FAAD14"],
    ["Pembelian Bulan Ini", d.pembelian_bulan_ini, <SwapOutlined />, "#F9F0FF", "#722ED1"],
    ["Total Penjualan Kredit", d.penjualan_kredit, <FileTextOutlined />, "#E6F7FF", "#1890FF"],
    ["Total Pembelian Kredit", d.pembelian_kredit, <FileTextOutlined />, "#FFF1F0", "#F5222D"],
  ];

  return (
    <div>
      {d.pengumuman.map((p) => (
        <Alert key={p.id} type="info" showIcon message={p.judul} description={p.isi} style={{ marginBottom: 12 }} />
      ))}
      <WelcomeUser />
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        {stats.map(([title, value, icon, bg, color]) => (
          <Col xs={24} sm={12} xl={6} key={title}>
            <Card bordered={false} style={{ borderRadius: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: bg, color, fontSize: 24, display: "grid", placeItems: "center", flexShrink: 0 }}>{icon}</div>
                <Statistic title={title} value={value} formatter={rupiah} valueStyle={{ fontSize: 20, fontWeight: 700 }} />
              </div>
            </Card>
          </Col>
        ))}
      </Row>
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={14}>
          <Card title="Penjualan dan Pembelian 6 Bulan" bordered={false} style={{ borderRadius: 16 }}>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={d.grafik}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="bulan" fontSize={12} />
                <YAxis fontSize={12} tickFormatter={singkat} />
                <Tooltip formatter={rupiah} />
                <Legend />
                <Bar dataKey="penjualan" name="Penjualan" fill="#4671e6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="pembelian" name="Pembelian" fill="#fbbd38" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title={`Stok Menipis (${d.jumlah_barang} barang aktif)`} bordered={false} style={{ borderRadius: 16 }}>
            <Table size="small" pagination={false} scroll={{ x: true }} dataSource={d.stok_tipis}
              rowKey={(r) => r.NamaGudang + r.NamaBrg} locale={{ emptyText: "Tidak ada stok menipis" }}
              columns={[{ title: "Barang", dataIndex: "NamaBrg" }, { title: "Gudang", dataIndex: "NamaGudang" },
                { title: "Stok", dataIndex: "QtyStok", align: "right" }, { title: "Min", dataIndex: "MinStok", align: "right" }]} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
