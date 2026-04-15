import React, { useState } from 'react';
import { Checkbox, Button, Input, Popconfirm, Space, Typography, DatePicker, Select } from 'antd';
import type { Todo } from '../types';
import dayjs from 'dayjs';

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, data: Partial<Pick<Todo, 'text' | 'dueDate' | 'comment' | 'done' | 'priority'>>) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.text);
  const [due, setDue] = useState<string | null>(todo.dueDate ?? null);
  const [comment, setComment] = useState<string>(todo.comment ?? '');
  const [priority, setPriority] = useState<'low'|'medium'|'high'>(todo.priority ?? 'medium');

  const save = () => {
    const v = value.trim();
    const payload: Partial<{ text: string; dueDate?: string | null; comment?: string | null; priority?: string | null }> = {}
    if (v) payload.text = v
    payload.dueDate = due
    payload.comment = comment ? comment.trim() : null
    payload.priority = priority
    
    onEdit(todo.id, payload)
    setEditing(false);
  };

  return (
    <div style={{ width: '100%' }}>
      <Space style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <Space>
          <Checkbox checked={todo.done} onChange={() => onToggle(todo.id)} />
          {editing ? (
            <Input value={value} onChange={e => setValue(e.target.value)} onPressEnter={save} onBlur={save} style={{ width: 400 }} />
          ) : (
            <div>
              <Typography.Text delete={todo.done} onDoubleClick={() => setEditing(true)}>
                {todo.text}
              </Typography.Text>
              {todo.dueDate ? (
                <div style={{ fontSize: 12, color: '#888' }}>Hạn: {dayjs(todo.dueDate).format('YYYY-MM-DD')}</div>
              ) : null}
              {todo.comment ? (
                <div style={{ fontSize: 12, color: '#666' }}>{todo.comment}</div>
              ) : null}
            </div>
          )}
        </Space>
        <Space>
          <Button size="small" onClick={() => setEditing(s => !s)}>
            {editing ? 'Hủy' : 'Sửa'}
          </Button>
          <Popconfirm title="Xóa todo này?" onConfirm={() => onDelete(todo.id)}>
            <Button danger size="small">Xóa</Button>
          </Popconfirm>
        </Space>
      </Space>
      {editing ? (
        <div style={{ marginTop: 8, display: 'flex', gap: 8, alignItems: 'center' }}>
          <DatePicker value={due ? dayjs(due) : undefined} onChange={(v: dayjs.Dayjs | null) => setDue(v ? v.toISOString() : null)} />
          <Input.TextArea value={comment} onChange={e => setComment(e.target.value)} rows={2} style={{ width: 360 }} />
          <Select value={priority} onChange={(v) => setPriority(v as any)} options={[{ label: 'Low', value: 'low' }, { label: 'Medium', value: 'medium' }, { label: 'High', value: 'high' }]} style={{ width: 120 }} />
          <Button type="primary" onClick={save}>Lưu</Button>
        </div>
      ) : null}
    </div>
  );
}
