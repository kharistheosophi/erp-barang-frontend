import { useEffect, useState } from "react";
import { Card, Table, Button, Modal, Form, Input, Select, Tag, message } from "antd";
import API from "../services/api";

export default function Pengguna() {
  const [rows, setRows] = useState([]);
  const [batas, setBatas] = useState(1);
  const [edit, setEdit] = useState(null); // null = tertutup, {} = baru
  const [form] = Form.useForm();

  const load = () => API.get("/pengguna/")
    .then((r) => { setRows(r.data.data); setBatas(r.data.batas); })
    .catch(() => message.error("Gagal memuat pengguna"));
  useEffect(() => { load(); }, []);

  const buka = (r) => {
    form.resetFields();
    if (r) form.setFieldsValue({ username: r.Username, nama: r.NamaLengkap, role: r.Role === "Pemilik" ? "Pemilik" : "Staff", status: r.Status });
    setEdit(r || {});
  };

  const simpan = async () => {
    const v = await form.validateFields();
    try {
      if (edit.UserId) await API.put(`/pengguna/${edit.UserId}`, v);
      else await API.post("/pengguna/", v);
      message.success("Tersimpan");
      setEdit(null);
      load();
    } catch (e) {
      message.error(e.response?.data?.error || "Gagal menyimpan");
    }
  };

  const baru = !edit?.UserId;
  return (
    <Card title={`Daftar Pengguna (${rows.filter((r) => r.Status === "1").length} dari ${batas >= 9999 ? "tanpa batas" : batas})`}
      extra={<Button type="primary" onClick={() => buka()}>Tambah</Button>}>
      <Table rowKey="UserId" dataSource={rows} scroll={{ x: 600 }} columns={[
        { title: "Username", dataIndex: "Username" },
        { title: "Nama", dataIndex: "NamaLengkap" },
        { title: "Peran", dataIndex: "Role" },
        { title: "Status", dataIndex: "Status", render: (s) => <Tag color={s === "1" ? "green" : "default"}>{s === "1" ? "Aktif" : "Nonaktif"}</Tag> },
        { title: "Aksi", render: (_, r) => <Button type="link" onClick={() => buka(r)}>Ubah</Button> },
      ]} />
      <Modal title={baru ? "Tambah Pengguna" : "Ubah Pengguna"} open={!!edit} onOk={simpan} onCancel={() => setEdit(null)} okText="Simpan" cancelText="Batal">
        <Form form={form} layout="vertical" initialValues={{ role: "Staff", status: "1" }}>
          <Form.Item name="username" label="Username" rules={[{ required: true }]}><Input disabled={!baru} /></Form.Item>
          <Form.Item name="nama" label="Nama lengkap"><Input /></Form.Item>
          <Form.Item name="password" label={baru ? "Password" : "Password baru (kosongkan jika tidak diubah)"} rules={[{ required: baru }, { min: 8 }]}><Input.Password /></Form.Item>
          <Form.Item name="role" label="Peran"><Select options={[{ value: "Staff", label: "Staff" }, { value: "Pemilik", label: "Pemilik" }]} /></Form.Item>
          {!baru && <Form.Item name="status" label="Status"><Select options={[{ value: "1", label: "Aktif" }, { value: "0", label: "Nonaktif" }]} /></Form.Item>}
        </Form>
      </Modal>
    </Card>
  );
}
