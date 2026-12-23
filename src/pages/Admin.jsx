import { useEffect, useState } from "react";
import { Card, Row, Col, Statistic, Tabs, Table, Button, Modal, Form, Input, InputNumber, Select, Switch, Tag, Popconfirm, Result, message } from "antd";
import API from "../services/api";

const galat = (e) => message.error(e.response?.data?.error || "Gagal memproses");

export default function Admin() {
  const superAdmin = JSON.parse(localStorage.getItem("user") || "{}").SuperAdmin;
  const [sum, setSum] = useState({});
  const [toko, setToko] = useState([]);
  const [paket, setPaket] = useState([]);
  const [info, setInfo] = useState([]);
  const [pilihToko, setPilihToko] = useState(null);
  const [pilihPaket, setPilihPaket] = useState(null);
  const [fToko] = Form.useForm();
  const [fPaket] = Form.useForm();
  const [fInfo] = Form.useForm();

  const load = async () => {
    try {
      const [a, b, c, d] = await Promise.all(["ringkasan", "toko", "paket", "pengumuman"].map((x) => API.get(`/admin/${x}`)));
      setSum(a.data.data); setToko(b.data.data); setPaket(c.data.data); setInfo(d.data.data);
    } catch (e) { galat(e); }
  };
  useEffect(() => { if (superAdmin) load(); }, []);

  if (!superAdmin) return <Result status="403" title="Khusus admin aplikasi" />;

  const aksi = async (fn) => {
    try { await fn(); message.success("Tersimpan"); load(); return true; }
    catch (e) { galat(e); return false; }
  };

  const tabs = [
    {
      key: "toko", label: "Toko",
      children: (
        <Table rowKey="id" dataSource={toko} scroll={{ x: 900 }} columns={[
          { title: "ID", dataIndex: "id" },
          { title: "Toko", dataIndex: "nama" },
          { title: "Paket", dataIndex: "paket", render: (k, r) => <>{paket.find((p) => p.kode === k)?.nama || k} {r.is_trial ? <Tag color="orange">uji coba</Tag> : null}</> },
          { title: "Berlaku sampai", dataIndex: "paket_sampai", render: (v) => v || "-" },
          { title: "Pengguna", dataIndex: "jumlah_user" },
          { title: "Status", dataIndex: "status", render: (s) => <Tag color={s === "aktif" ? "green" : "red"}>{s}</Tag> },
          {
            title: "Aksi", render: (_, r) => (
              <>
                <Button type="link" onClick={() => { fToko.setFieldsValue({ paket: r.paket, bulan: 1 }); setPilihToko(r); }}>Atur paket</Button>
                {r.id !== 1 && (
                  <Popconfirm title={r.status === "aktif" ? "Nonaktifkan toko ini?" : "Aktifkan toko ini?"}
                    onConfirm={() => aksi(() => API.put(`/admin/toko/${r.id}`, { status: r.status === "aktif" ? "nonaktif" : "aktif" }))}>
                    <Button type="link" danger={r.status === "aktif"}>{r.status === "aktif" ? "Nonaktifkan" : "Aktifkan"}</Button>
                  </Popconfirm>
                )}
              </>
            ),
          },
        ]} />
      ),
    },
    {
      key: "paket", label: "Paket dan Harga",
      children: (
        <Table rowKey="kode" dataSource={paket} pagination={false} scroll={{ x: 700 }} columns={[
          { title: "Nama", dataIndex: "nama" },
          { title: "Harga/bulan", dataIndex: "harga", render: (v) => `Rp ${v.toLocaleString("id-ID")}` },
          { title: "Maks. user", dataIndex: "max_user" },
          { title: "Maks. gudang", dataIndex: "max_gudang" },
          { title: "Tampil", dataIndex: "aktif", render: (v) => (v ? "Ya" : "Tidak") },
          { title: "Aksi", render: (_, r) => <Button type="link" onClick={() => { fPaket.setFieldsValue({ ...r, aktif: !!r.aktif }); setPilihPaket(r); }}>Ubah</Button> },
        ]} />
      ),
    },
    {
      key: "info", label: "Pengumuman",
      children: (
        <>
          <Form form={fInfo} layout="vertical" onFinish={async (v) => { if (await aksi(() => API.post("/admin/pengumuman", v))) fInfo.resetFields(); }}>
            <Form.Item name="judul" label="Judul" rules={[{ required: true }]}><Input maxLength={150} /></Form.Item>
            <Form.Item name="isi" label="Isi" rules={[{ required: true }]}><Input.TextArea rows={3} /></Form.Item>
            <Button type="primary" htmlType="submit">Terbitkan ke semua toko</Button>
          </Form>
          <Table rowKey="id" dataSource={info} style={{ marginTop: 16 }} columns={[
            { title: "Judul", dataIndex: "judul" }, { title: "Isi", dataIndex: "isi" },
            { title: "Aksi", render: (_, r) => <Popconfirm title="Hapus?" onConfirm={() => aksi(() => API.delete(`/admin/pengumuman/${r.id}`))}><Button type="link" danger>Hapus</Button></Popconfirm> },
          ]} />
        </>
      ),
    },
  ];

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        {[["Total toko", sum.toko], ["Berbayar", sum.berbayar], ["Uji coba", sum.uji_coba], ["Perkiraan omzet/bulan", `Rp ${(sum.mrr || 0).toLocaleString("id-ID")}`]].map(([t, v]) => (
          <Col xs={12} lg={6} key={t}><Card><Statistic title={t} value={v ?? 0} /></Card></Col>
        ))}
      </Row>
      <Card title="CMS Admin Aplikasi"><Tabs items={tabs} /></Card>

      <Modal title={`Atur paket: ${pilihToko?.nama || ""}`} open={!!pilihToko} onCancel={() => setPilihToko(null)}
        onOk={async () => { const v = await fToko.validateFields(); if (await aksi(() => API.put(`/admin/toko/${pilihToko.id}`, v))) setPilihToko(null); }}>
        <Form form={fToko} layout="vertical">
          <Form.Item name="paket" label="Paket" rules={[{ required: true }]}><Select options={paket.map((p) => ({ value: p.kode, label: p.nama }))} /></Form.Item>
          <Form.Item name="bulan" label="Lama (bulan, diabaikan untuk Free)"><InputNumber min={1} max={36} /></Form.Item>
        </Form>
      </Modal>

      <Modal title="Ubah paket" open={!!pilihPaket} onCancel={() => setPilihPaket(null)}
        onOk={async () => { const v = await fPaket.validateFields(); if (await aksi(() => API.put(`/admin/paket/${pilihPaket.kode}`, v))) setPilihPaket(null); }}>
        <Form form={fPaket} layout="vertical">
          <Form.Item name="nama" label="Nama" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="harga" label="Harga per bulan" rules={[{ required: true }]}><InputNumber min={0} style={{ width: "100%" }} /></Form.Item>
          <Form.Item name="max_user" label="Maks. pengguna" rules={[{ required: true }]}><InputNumber min={1} /></Form.Item>
          <Form.Item name="max_gudang" label="Maks. gudang" rules={[{ required: true }]}><InputNumber min={1} /></Form.Item>
          <Form.Item name="fitur" label="Daftar fitur (satu per baris)"><Input.TextArea rows={5} /></Form.Item>
          <Form.Item name="aktif" label="Tampilkan di Paket Saya" valuePropName="checked"><Switch /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
