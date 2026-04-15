import React from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { apiRegister, setSession } from '../services/auth';

export default function Register() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async (vals: { username: string; password: string }) => {
    const { username, password } = vals;
    const r = (await apiRegister(username, password)) as unknown as { token?: string; user?: { id: string; username: string }; ok?: false; message?: string };
    if (!r || r.ok === false) {
      return message.error((r as { message?: string }).message || 'Đăng ký thất bại');
    }
    // backend trả { token, user }
    setSession(r.token!, r.user);
    // notify app about auth change
    window.dispatchEvent(new CustomEvent('auth-change'));
    message.success('Đăng ký thành công');
    navigate('/todos');
  };

  return (
    <Card title="Đăng ký" style={{ maxWidth: 480, margin: '48px auto' }}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="username" label="Username" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="password" label="Mật khẩu" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">Đăng ký</Button>
        </Form.Item>
      </Form>
    </Card>
  );
}