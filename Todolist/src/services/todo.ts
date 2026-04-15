// Todolist/src/services/todo.ts
export type Todo = { id: string; text: string; done: boolean; createdAt: string; updatedAt?: string; dueDate?: string | null; comment?: string | null };

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:4000';
import { getToken } from './auth';
import { errorMessage } from '../utils/error';

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiGetTodos(): Promise<Todo[] | { ok: false; message: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/todos`, { headers: { 'Content-Type': 'application/json', ...authHeaders() } });
    if (!res.ok) {
      const body = await res.text();
      return { ok: false, message: body || res.statusText };
    }
    return (await res.json()) as Todo[];
  } catch (err: unknown) {
    return { ok: false, message: errorMessage(err) };
  }
}

export async function apiCreateTodo(text: string, dueDate?: string | null, comment?: string | null, priority?: 'low'|'medium'|'high') {
  try {
    const res = await fetch(`${API_BASE}/api/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify({ text, dueDate, comment, priority }),
    });
    if (!res.ok) {
      const body = await res.text();
      return { ok: false, message: body || res.statusText };
    }
    return await res.json();
  } catch (err: unknown) {
    return { ok: false, message: errorMessage(err) };
  }
}

export async function apiUpdateTodo(id: string, data: Partial<Pick<Todo, 'text' | 'done' | 'dueDate' | 'comment' | 'priority'>>) {
  try {
    const res = await fetch(`${API_BASE}/api/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.text();
      return { ok: false, message: body || res.statusText };
    }
    return await res.json();
  } catch (err: unknown) {
    return { ok: false, message: errorMessage(err) };
  }
}

export async function apiDeleteTodo(id: string) {
  try {
    const res = await fetch(`${API_BASE}/api/todos/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
    });
    if (!res.ok) {
      const body = await res.text();
      return { ok: false, message: body || res.statusText };
    }
    return await res.json();
  } catch (err: unknown) {
    return { ok: false, message: errorMessage(err) };
  }
}