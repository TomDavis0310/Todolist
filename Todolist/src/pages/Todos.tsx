import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Segmented, Spin, message } from 'antd';
import AddTodo from '../components/AddTodo';
import TodoList from '../components/TodoList';
import type { Todo, TodoFilter } from '../types';
import { createTodo } from '../types';
import { getTodos as getLocalTodos, addTodo as addLocalTodo, updateTodo as updateLocalTodo, removeTodo as removeLocalTodo, subscribeStorage } from '../services/storage';
import { apiGetTodos, apiCreateTodo, apiUpdateTodo, apiDeleteTodo } from '../services/todo';
import { getCurrentUser } from '../services/auth';

export default function TodosPage(): JSX.Element {
	const [todos, setTodos] = useState<Todo[]>(() => getLocalTodos());
	const [filter, setFilter] = useState<TodoFilter>('all');
	const [loading, setLoading] = useState(false);
	const [currentUser, setCurrentUser] = useState(getCurrentUser);

	useEffect(() => {
		const onAuth = () => setCurrentUser(getCurrentUser());
		window.addEventListener('auth-change', onAuth);
		return () => window.removeEventListener('auth-change', onAuth);
	}, []);

	useEffect(() => {
		let mounted = true;
		if (currentUser) {
			setLoading(true);
			(async () => {
				try {
					const res = await apiGetTodos();
					if (!mounted) return;
					if (Array.isArray(res)) setTodos(res);
					else message.error((res as any)?.message || 'Không tải được todos từ server');
				} catch (err: unknown) {
					const { errorMessage } = await import('../utils/error');
					message.error(errorMessage(err) || 'Không tải được todos từ server');
				} finally {
					if (mounted) setLoading(false);
				}
			})();
			return () => {
				mounted = false;
			};
		}
		const unsub = subscribeStorage(setTodos);
		setTodos(getLocalTodos());
		return () => unsub();
	}, [currentUser]);

	const handleAdd = async (text: string, dueDate?: string | null, comment?: string | null) => {
		if (currentUser) {
			setLoading(true);
			try {
				const res = await apiCreateTodo(text, dueDate, comment);
				if (res && (res as any).ok === false) return message.error((res as any).message || 'Tạo todo thất bại');
				setTodos(prev => [(res as Todo), ...prev]);
				message.success('Đã tạo todo');
			} catch (err: unknown) {
				const { errorMessage } = await import('../utils/error');
				message.error(errorMessage(err) || 'Lỗi khi tạo todo');
			} finally {
				setLoading(false);
			}
		} else {
			const t = createTodo(text, dueDate, comment);
			addLocalTodo(t);
			setTodos(prev => [t, ...prev]);
		}
	};

	const handleToggle = async (id: string) => {
		const t = todos.find(x => x.id === id);
		if (!t) return;
		const payload = { done: !t.done };
		if (currentUser) {
			setLoading(true);
			try {
				const res = await apiUpdateTodo(id, payload);
				if (res && (res as any).ok === false) return message.error((res as any).message || 'Cập nhật thất bại');
				setTodos(prev => prev.map(p => (p.id === id ? (res as Todo) : p)));
			} catch (err: unknown) {
				const { errorMessage } = await import('../utils/error');
				message.error(errorMessage(err) || 'Cập nhật thất bại');
			} finally {
				setLoading(false);
			}
		} else {
			const updated = { ...t, done: !t.done, updatedAt: new Date().toISOString() };
			updateLocalTodo(updated);
			setTodos(prev => prev.map(p => (p.id === id ? updated : p)));
		}
	};

	const handleDelete = async (id: string) => {
		if (currentUser) {
			setLoading(true);
			try {
				const res = await apiDeleteTodo(id);
				if (res && (res as any).ok === false) return message.error((res as any).message || 'Xoá thất bại');
				setTodos(prev => prev.filter(p => p.id !== id));
				message.success('Đã xoá');
			} catch (err: unknown) {
				const { errorMessage } = await import('../utils/error');
				message.error(errorMessage(err) || 'Xoá thất bại');
			} finally {
				setLoading(false);
			}
		} else {
			removeLocalTodo(id);
			setTodos(prev => prev.filter(p => p.id !== id));
		}
	};

	const handleEdit = async (id: string, data: Partial<Pick<Todo, 'text' | 'dueDate' | 'comment' | 'done'>>) => {
		const t = todos.find(x => x.id === id);
		if (!t) return;
		if (currentUser) {
			setLoading(true);
			try {
				const res = await apiUpdateTodo(id, data as any);
				if (res && (res as any).ok === false) return message.error((res as any).message || 'Cập nhật thất bại');
				setTodos(prev => prev.map(p => (p.id === id ? (res as Todo) : p)));
				message.success('Đã cập nhật');
			} catch (err: unknown) {
				const { errorMessage } = await import('../utils/error');
				message.error(errorMessage(err) || 'Cập nhật thất bại');
			} finally {
				setLoading(false);
			}
		} else {
			const updated = { ...t, ...data, updatedAt: new Date().toISOString() };
			updateLocalTodo(updated as Todo);
			setTodos(prev => prev.map(p => (p.id === id ? updated : p)));
		}
	};

	const filtered = todos.filter(t => (filter === 'all' ? true : filter === 'done' ? t.done : !t.done));

	return (
		<Card>
			<Row gutter={[16, 16]}>
				<Col span={24}>
					<AddTodo onAdd={handleAdd} />
				</Col>
				<Col span={24}>
					<Segmented options={['all', 'active', 'done']} value={filter} onChange={(v: string | number) => setFilter(v as TodoFilter)} />
				</Col>
				<Col span={24}>
					{loading ? (
						<div style={{ textAlign: 'center', padding: 40 }}>
							<Spin />
						</div>
					) : (
						<TodoList todos={filtered} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} />
					)}
				</Col>
			</Row>
		</Card>
	);
}
