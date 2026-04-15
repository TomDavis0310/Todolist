export type Todo = {
  id: string;
  text: string;
  done: boolean;
  createdAt: string;
  updatedAt?: string;
  dueDate?: string | null;
  comment?: string | null;
  priority?: 'low' | 'medium' | 'high';
};

export type TodoFilter = 'all' | 'active' | 'done';

export function createTodo (text: string, dueDate?: string | null, comment?: string | null): Todo {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    text,
    done: false,
    createdAt: now,
    updatedAt: now,
    dueDate: dueDate ?? null,
    comment: comment ?? null,
  };
}