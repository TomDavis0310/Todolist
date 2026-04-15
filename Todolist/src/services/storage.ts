import type { Todo } from '../types';

const STORAGE_KEY = 'todos_v1';

export function getTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Todo[]) : [];
  } catch {
    return [];
  }
}

export function setTodos(todos: Todo[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    void 0
  }
}

export function addTodo(todo: Todo): void {
  const todos = getTodos();
  todos.unshift(todo);
  setTodos(todos);
}

export function updateTodo(updated: Todo): void {
  const todos = getTodos().map(t => (t.id === updated.id ? { ...t, ...updated, updatedAt: new Date().toISOString() } : t));
  setTodos(todos);
}

export function removeTodo(id: string): void {
  const todos = getTodos().filter(t => t.id !== id);
  setTodos(todos);
}

/** Sync helper: returns unsubscribe function */
export function subscribeStorage(onChange: (todos: Todo[]) => void): () => void {
  const handler = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      try {
        onChange(e.newValue ? (JSON.parse(e.newValue) as Todo[]) : []);
      } catch {
        void 0
      }
    }
  };
  window.addEventListener('storage', handler);
  return () => window.removeEventListener('storage', handler);
}