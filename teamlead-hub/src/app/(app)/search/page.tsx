"use client"

import { useMemo, useState } from 'react'

interface ResultItem { type: 'task' | 'note' | 'release'; id: string; title: string; text: string }

const seed: ResultItem[] = [
	{ type: 'task', id: '1', title: 'Prepare sprint planning deck', text: 'Meeting' },
	{ type: 'note', id: 'n1', title: 'Incident 2025-08-15', text: 'DB connection pool exhaustion' },
	{ type: 'release', id: 'r1', title: 'Checkout failures for EU region', text: 'Rolled back' },
]

export default function SearchPage() {
	const [q, setQ] = useState('')
	const [type, setType] = useState<'All' | 'task' | 'note' | 'release'>('All')

	const results = useMemo(() => {
		return seed.filter(r =>
			(q ? (r.title + ' ' + r.text).toLowerCase().includes(q.toLowerCase()) : true) &&
			(type === 'All' ? true : r.type === type)
		)
	}, [q, type])

	return (
		<div className="space-y-4">
			<div className="flex items-end gap-2 flex-wrap">
				<div>
					<label className="block text-xs text-slate-500">Search</label>
					<input className="input" value={q} onChange={e => setQ(e.target.value)} placeholder="Search tasks, notes, logs" />
				</div>
				<div>
					<label className="block text-xs text-slate-500">Type</label>
					<select className="input" value={type} onChange={e => setType(e.target.value as any)}>
						<option>All</option>
						<option value="task">Tasks</option>
						<option value="note">Notes</option>
						<option value="release">Release Logs</option>
					</select>
				</div>
			</div>
			<div className="grid gap-2">
				{results.map(r => (
					<div key={r.id} className="card p-3">
						<div className="text-sm font-medium">{r.title}</div>
						<div className="text-xs text-slate-600">{r.text}</div>
					</div>
				))}
				{results.length === 0 && <div className="text-slate-500 text-sm">No results</div>}
			</div>
		</div>
	)
}