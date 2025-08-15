"use client"

import { useEffect, useMemo, useState } from 'react'
import { formatDate } from '@/lib/utils'
import type { Task, Priority, Category, TaskStatus } from '@/lib/types'

const defaultTasks: Task[] = [
	{
		id: '1',
		user_id: 'me',
		title: 'Prepare sprint planning deck',
		priority: 'High',
		category: 'Meeting',
		due_date: new Date().toISOString(),
		status: 'Open',
		is_completed: false,
		is_pinned: true,
		created_at: new Date().toISOString(),
	},
]

export default function TasksPage() {
	const [tasks, setTasks] = useState<Task[]>(defaultTasks)
	const [query, setQuery] = useState('')
	const [priority, setPriority] = useState<Priority | 'All'>('All')
	const [category, setCategory] = useState<Category | 'All'>('All')
	const [status, setStatus] = useState<TaskStatus | 'All'>('All')

	const filtered = useMemo(() => {
		return tasks.filter(t =>
			(query ? t.title.toLowerCase().includes(query.toLowerCase()) : true) &&
			(priority === 'All' ? true : t.priority === priority) &&
			(category === 'All' ? true : t.category === category) &&
			(status === 'All' ? true : t.status === status)
		)
	}, [tasks, query, priority, category, status])

	function addTask() {
		const newTask: Task = {
			id: crypto.randomUUID(),
			user_id: 'me',
			title: 'New Task',
			priority: 'Medium',
			category: 'Daily Activity',
			due_date: null,
			status: 'Open',
			is_completed: false,
			is_pinned: false,
			created_at: new Date().toISOString(),
		}
		setTasks(prev => [newTask, ...prev])
	}

	function updateTask(id: string, patch: Partial<Task>) {
		setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...patch } : t)))
	}

	function deleteTask(id: string) {
		setTasks(prev => prev.filter(t => t.id !== id))
	}

	return (
		<div className="space-y-4">
			<div className="flex gap-2 items-end flex-wrap">
				<div>
					<label className="block text-xs text-slate-500">Search</label>
					<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find tasks" className="input" />
				</div>
				<div>
					<label className="block text-xs text-slate-500">Priority</label>
					<select className="input" value={priority} onChange={e => setPriority(e.target.value as any)}>
						<option>All</option>
						<option>High</option>
						<option>Medium</option>
						<option>Low</option>
					</select>
				</div>
				<div>
					<label className="block text-xs text-slate-500">Category</label>
					<select className="input" value={category} onChange={e => setCategory(e.target.value as any)}>
						<option>All</option>
						<option>Release</option>
						<option>Prod Issue</option>
						<option>Daily Activity</option>
						<option>Meeting</option>
					</select>
				</div>
				<div>
					<label className="block text-xs text-slate-500">Status</label>
					<select className="input" value={status} onChange={e => setStatus(e.target.value as any)}>
						<option>All</option>
						<option>Open</option>
						<option>In Progress</option>
						<option>Blocked</option>
						<option>Done</option>
					</select>
				</div>
				<button className="btn" onClick={addTask}>Add Task</button>
			</div>

			<div className="grid gap-3">
				{filtered.map(task => (
					<div key={task.id} className="card p-3">
						<div className="flex items-center justify-between">
							<input className="text-sm font-medium w-full mr-2 focus:outline-none" value={task.title} onChange={e => updateTask(task.id, { title: e.target.value })} />
							<div className="flex items-center gap-2">
								<button className="text-xs text-slate-500" onClick={() => updateTask(task.id, { is_pinned: !task.is_pinned })}>{task.is_pinned ? 'Unpin' : 'Pin'}</button>
								<button className="text-xs text-red-600" onClick={() => deleteTask(task.id)}>Delete</button>
							</div>
						</div>
						<div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2 text-xs">
							<select className="input" value={task.priority} onChange={e => updateTask(task.id, { priority: e.target.value as Priority })}>
								<option>High</option>
								<option>Medium</option>
								<option>Low</option>
							</select>
							<select className="input" value={task.category} onChange={e => updateTask(task.id, { category: e.target.value as any })}>
								<option>Release</option>
								<option>Prod Issue</option>
								<option>Daily Activity</option>
								<option>Meeting</option>
							</select>
							<input type="date" className="input" value={task.due_date ? formatDate(task.due_date) : ''} onChange={e => updateTask(task.id, { due_date: e.target.value ? new Date(e.target.value).toISOString() : null })} />
							<select className="input" value={task.status} onChange={e => updateTask(task.id, { status: e.target.value as any })}>
								<option>Open</option>
								<option>In Progress</option>
								<option>Blocked</option>
								<option>Done</option>
							</select>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}