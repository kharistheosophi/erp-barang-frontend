import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Table, Form, Input, Button, Card, Result, message } from "antd";
import API from "../services/api";

export default function Modul() {
  const { nama } = useParams();
  const [state, setState] = useState({ columns: [], data: [] });
  const [form] = Form.useForm();
  const call = async (body) => {
    try {
      const r = body ? await API.post(`/modul/${nama}`, body) : await API.get(`/modul/${nama}`);
      setState(r.data); form.resetFields();
    } catch (e) {
      if (e.response?.status === 402) setState({ locked: e.response.data.error });
      else message.error("Gagal memproses data");
    }
  };
  useEffect(() => { setState({ columns: [], data: [] }); call(); }, [nama]);
  if (state.locked) return <Result status="403" title="Fitur berbayar" subTitle={state.locked} />;
  return (
    <Card title={nama.toUpperCase()}>
      <Form form={form} layout="inline" onFinish={call} style={{ gap: 8, marginBottom: 16 }}>
        {state.columns.map((c) => <Form.Item key={c} name={c} rules={[{ required: true }]}><Input placeholder={c} type={c === "tanggal" ? "date" : "text"} /></Form.Item>)}
        <Button type="primary" htmlType="submit">Simpan</Button>
      </Form>
      <Table rowKey="id" dataSource={state.data} columns={state.columns.map((c) => ({ title: c, dataIndex: c }))} scroll={{ x: true }} />
    </Card>
  );
}
