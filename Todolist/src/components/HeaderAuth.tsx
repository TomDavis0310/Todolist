import React from 'react';
import { Button } from 'antd';
import { Link } from 'react-router-dom';
import type { User } from '../services/auth';

type Props = {
  currentUser: User | null;
  onLogout: () => void;
};

export default function HeaderAuth({ currentUser, onLogout }: Props) {
  if (currentUser) {
    return (
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <span>Xin chào, {currentUser.username}</span>
        <Button onClick={onLogout}>Đăng xuất</Button>
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <Link to="/login">Đăng nhập</Link>
      <Link to="/register">Đăng ký</Link>
    </div>
  );
}