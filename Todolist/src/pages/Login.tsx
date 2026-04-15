import React from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { apiLogin, setSession } from '../services/auth';

export default function Login() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const location = useLocation() as unknown as { state?: { from?: { pathname?: string } } };
  const from = location.state?.from?.pathname || '/todos';

  const onFinish = async (vals: { username: string; password: string }) => {
    const { username, password } = vals;
    const r = (await apiLogin(username, password)) as unknown as { token?: string; user?: { id: string; username: string }; ok?: false; message?: string };
    if (!r || r.ok === false) {
      return message.error((r as { message?: string }).message || 'Đăng nhập thất bại');
    }
    setSession(r.token!, r.user);
    // notify app about auth change
    window.dispatchEvent(new CustomEvent('auth-change'));
    message.success('Đăng nhập thành công');
    navigate(from, { replace: true });
  };

  return (
    <Card title="Đăng nhập" style={{ maxWidth: 420, margin: '48px auto' }}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="username" label="Username" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="password" label="Mật khẩu" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">Đăng nhập</Button>
          <Link to="/register" style={{ marginLeft: 12 }}>Đăng ký</Link>
        </Form.Item>
      </Form>
    </Card>
  );
}