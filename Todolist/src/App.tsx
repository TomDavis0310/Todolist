import React, { useState, useEffect } from 'react';
import { Link, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Breadcrumb, Layout, Menu, theme } from 'antd';
import { PieChartOutlined, DesktopOutlined } from '@ant-design/icons';
import type { User } from './services/auth';
import { getCurrentUser, logout } from './services/auth';
import HeaderAuth from './components/HeaderAuth';
import Home from './pages/Home';
import Todos from './pages/Todos';
import Login from './pages/Login';
import Register from './pages/Register';

const { Header, Content, Footer, Sider } = Layout;

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<User | null>(getCurrentUser());

  useEffect(() => {
    const onAuth = () => setCurrentUser(getCurrentUser());
    window.addEventListener('auth-change', onAuth);
    return () => window.removeEventListener('auth-change', onAuth);
  }, []);

  const handleLogout = () => {
    logout();
    setCurrentUser(null);
    navigate('/login');
  };

  const pathToKey = (path: string) => {
    if (path === '/' || path === '') return 'home';
    if (path.startsWith('/todos')) return 'todos';
    return 'home';
  };

  const selectedKey = pathToKey(location.pathname);

  const breadcrumbItems =
    selectedKey === 'todos' ? [{ title: 'Home', href: '/' }, { title: 'Todos' }] : [{ title: 'Home' }];

  const menuItems = [
    { key: 'home', icon: <PieChartOutlined />, label: <Link to="/">Home</Link> },
    { key: 'todos', icon: <DesktopOutlined />, label: <Link to="/todos">Todos</Link> },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={value => setCollapsed(value)}>
        <div className="demo-logo-vertical" style={{ height: 48, margin: 16, background: 'rgba(255,255,255,0.1)' }} />
        <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]} items={menuItems} />
      </Sider>

      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer, display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: 16 }}>
          <div />
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginRight: 16 }}>
            <HeaderAuth currentUser={currentUser} onLogout={handleLogout} />
          </div>
        </Header>

        <Content style={{ margin: '0 16px' }}>
          <Breadcrumb style={{ margin: '16px 0' }} items={breadcrumbItems} />
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/todos" element={<Todos />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>TodoList ©{new Date().getFullYear()}</Footer>
      </Layout>
    </Layout>
  );
}
