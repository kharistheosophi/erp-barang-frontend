import { useEffect, useState } from "react";
import { Row, Col, Card, Button, Tag, Alert, Spin, Typography, Popconfirm, message } from "antd";
import { CheckOutlined, CrownOutlined } from "@ant-design/icons";
import API from "../services/api";

const { Title, Text } = Typography;
const WA = "https://wa.me/62895422355579";
const batas = (n) => (n >= 9999 ? "Tanpa batas" : n);

export default function PaketSaya() {
  const [d, setD] = useState(null);
  const load = () => API.get("/langganan/").then((r) => setD(r.data.data)).catch(() => message.error("Gagal memuat paket"));
  useEffect(() => { load(); }, []);

  const coba = async () => {
    try {
      await API.post("/langganan/coba");
      message.success("Uji coba aktif. Selamat mencoba!");
      load();
    } catch (e) {
      message.error(e.response?.data?.error || "Gagal memulai uji coba");
    }
  };

  if (!d) return <Spin size="large" style={{ display: "block", marginTop: 80 }} />;
  const aktif = d.daftar.find((p) => p.kode === d.paket_aktif);
  const toko = JSON.parse(localStorage.getItem("user") || "{}").Toko;

  return (
    <div>
      <Title level={3}><CrownOutlined style={{ color: "#fbbd38" }} /> Paket Saya</Title>
      <Alert showIcon style={{ marginBottom: 16 }} type={d.uji_coba ? "warning" : "info"}
        message={`Paket ${aktif?.nama || d.paket_aktif}${d.uji_coba ? " (uji coba)" : ""}${d.sampai ? `, berlaku sampai ${new Date(d.sampai).toLocaleDateString("id-ID")}` : ""}`}
        description={aktif && `Pengguna ${d.pemakaian.user} dari ${batas(aktif.max_user)}. Gudang ${d.pemakaian.gudang} dari ${batas(aktif.max_gudang)}.`} />
      {d.bisa_uji_coba && (
        <Card style={{ marginBottom: 16, background: "#fff8ea", borderColor: "#fbbd38" }}>
          <Title level={4} style={{ marginTop: 0 }}>Coba fitur Elite gratis {d.hari_uji_coba} hari</Title>
          <Text>Buka piutang, pengiriman, retur, dan kas. Tidak perlu bayar, berlaku satu kali per toko.</Text><br />
          <Popconfirm title="Mulai uji coba sekarang?" onConfirm={coba} okText="Mulai" cancelText="Batal">
            <Button type="primary" size="large" style={{ marginTop: 12 }}>Mulai Uji Coba</Button>
          </Popconfirm>
        </Card>
      )}
      <Row gutter={[16, 16]}>
        {d.daftar.map((p) => {
          const dipakai = p.kode === d.paket_aktif;
          const pesan = encodeURIComponent(`Halo, saya ingin paket ${p.nama} untuk toko ${toko || ""}`);
          return (
            <Col xs={24} sm={12} xl={6} key={p.kode}>
              <Card style={{ height: "100%", borderRadius: 16, borderColor: dipakai ? "#4671e6" : undefined, borderWidth: dipakai ? 2 : 1 }}>
                <Tag color={dipakai ? "blue" : "default"}>{p.nama}</Tag>
                <Title level={3}>{p.harga ? `Rp ${p.harga.toLocaleString("id-ID")}` : "Rp 0"}</Title>
                <Text type="secondary">{p.harga ? "per bulan, dibayar per tahun" : "gratis selamanya"}</Text>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  <li><CheckOutlined /> {batas(p.max_user)} pengguna</li>
                  <li><CheckOutlined /> {batas(p.max_gudang)} gudang</li>
                  {(p.fitur || "").split("\n").filter(Boolean).map((f) => <li key={f}><CheckOutlined /> {f}</li>)}
                </ul>
                {dipakai && !d.uji_coba ? <Button block disabled>Paket Aktif</Button>
                  : p.harga ? <Button block type="primary" href={`${WA}?text=${pesan}`} target="_blank">Beli via WhatsApp</Button> : null}
              </Card>
            </Col>
          );
        })}
      </Row>
    </div>
  );
}
