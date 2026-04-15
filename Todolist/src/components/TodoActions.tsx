import React from 'react';
import { Button, Popconfirm, Space } from 'antd';

type Props = {
  editing: boolean;
  onEditToggle: () => void;
  onDelete: () => void;
};

export default function TodoActions({ editing, onEditToggle, onDelete }: Props) {
  return (
    <Space>
      <Button size="small" onClick={onEditToggle}>
        {editing ? 'Hủy' : 'Sửa'}
      </Button>
      <Popconfirm title="Xóa todo này?" onConfirm={onDelete}>
        <Button danger size="small">
          Xóa
        </Button>
      </Popconfirm>
    </Space>
  );
}