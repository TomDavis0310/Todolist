import React from 'react';
import { Empty } from 'antd';
import type { Todo } from '../types';
import TodoItem from './TodoItem';

type Props = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, data: Partial<Pick<Todo, 'text' | 'dueDate' | 'comment' | 'done'>>) => void;
};

export default function TodoList({ todos, onToggle, onDelete, onEdit }: Props) {
  if (!todos || todos.length === 0) return <Empty description="Chưa có công việc" />;

  return (
    <div>
      {todos.map((t) => (
        <div key={t.id}>
          <TodoItem todo={t} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
        </div>
      ))}
    </div>
  );
}