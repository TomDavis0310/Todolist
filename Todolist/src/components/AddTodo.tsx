import React, { useState } from 'react';
import { Input, Button, message, DatePicker, Segmented } from 'antd';
import dayjs from 'dayjs';
import { PlusOutlined } from '@ant-design/icons';

interface Props {
  onAdd: (text: string, dueDate?: string | null, comment?: string | null, priority?: 'low'|'medium'|'high') => void;
}


const AddTodo: React.FC<Props> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [dueDate, setDueDate] = useState<string | null>(null);
  const [comment, setComment] = useState<string>('');
  const [priority, setPriority] = useState<'low'|'medium'|'high'>('medium');
  

  const handleAdd = () => {
    if (!text.trim()) {
      return message.warning('Vui lòng nhập nội dung công việc!');
    }
    onAdd(text.trim(), dueDate, comment ? comment.trim() : null, priority);
    setText('');
    setDueDate(null);
    setComment('');
    setPriority('medium');
  };

  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', alignItems: 'center' }}>
      <Input 
        placeholder="Thêm việc cần làm..." 
        value={text}
        onChange={(e) => setText(e.target.value)}
        onPressEnter={handleAdd}
      />
      <DatePicker value={dueDate ? dayjs(dueDate) : undefined} onChange={(v: dayjs.Dayjs | null) => setDueDate(v ? v.toISOString() : null)} />
      <Input.TextArea placeholder="Ghi chú (comment)" value={comment} onChange={e => setComment(e.target.value)} rows={1} style={{ width: 200 }} />
      <Segmented options={[{ label: 'Thấp', value: 'low' }, { label: 'Trung bình', value: 'medium' }, { label: 'Cao', value: 'high' }]} value={priority} onChange={(v) => setPriority(v as any)} />
      <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
        Thêm
      </Button>
    </div>
  );
};

export default AddTodo;