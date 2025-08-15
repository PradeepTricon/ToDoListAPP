"use client"

import { useMemo, useState } from 'react'
import type { ReleaseLog, Severity } from '@/lib/types'

const defaultLogs: ReleaseLog[] = [
	{
		id: 'r1',
		user_id: 'me',
		timestamp: new Date().toISOString(),
		description: 'Checkout failures for EU region',
		resolution_steps: 'Rolled back to previous version. Increased pool size.',
		severity: 'High',
	},
]

export default function ReleaseLogPage() {
	const [logs, setLogs] = useState<ReleaseLog[]>(defaultLogs)
	const [query, setQuery] = useState('')
	const [severity, setSeverity] = useState<Severity | 'All'>('All')

	const filtered = useMemo(() => {
		return logs.filter(l =>
			(query ? (l.description + ' ' + l.resolution_steps).toLowerCase().includes(query.toLowerCase()) : true) &&
			(severity === 'All' ? true : l.severity === severity)
		)
	}, [logs, query, severity])

	function addLog() {
		const log: ReleaseLog = {
			id: crypto.randomUUID(),
			user_id: 'me',
			timestamp: new Date().toISOString(),
			description: 'New incident',
			resolution_steps: '',
			severity: 'Medium',
		}
		setLogs(prev => [log, ...prev])
	}

	function updateLog(id: string, patch: Partial<ReleaseLog>) {
		setLogs(prev => prev.map(l => (l.id === id ? { ...l, ...patch } : l)))
	}

	function deleteLog(id: string) {
		setLogs(prev => prev.filter(l => l.id !== id))
	}

	return (
		<div className="space-y-4">
			<div className="flex items-end gap-2 flex-wrap">
				<div>
					<label className="block text-xs text-slate-500">Search</label>
					<input className="input" placeholder="Search logs" value={query} onChange={e => setQuery(e.target.value)} />
				</div>
				<div>
					<label className="block text-xs text-slate-500">Severity</label>
					<select className="input" value={severity} onChange={e => setSeverity(e.target.value as any)}>
						<option>All</option>
						<option>Critical</option>
						<option>High</option>
						<option>Medium</option>
						<option>Low</option>
					</select>
				</div>
				<button className="btn" onClick={addLog}>New Log</button>
			</div>

			<div className="grid gap-3">
				{filtered.map(l => (
					<div className="card p-3" key={l.id}>
						<div className="flex items-center justify-between">
							<input className="text-sm font-medium w-full mr-2 focus:outline-none" value={l.description} onChange={e => updateLog(l.id, { description: e.target.value })} />
							<div className="flex items-center gap-2">
								<select className="input text-xs" value={l.severity} onChange={e => updateLog(l.id, { severity: e.target.value as any })}>
									<option>Critical</option>
									<option>High</option>
									<option>Medium</option>
									<option>Low</option>
								</select>
								<button className="text-xs text-red-600" onClick={() => deleteLog(l.id)}>Delete</button>
							</div>
						</div>
						<textarea className="input mt-2" rows={3} placeholder="Resolution steps" value={l.resolution_steps} onChange={e => updateLog(l.id, { resolution_steps: e.target.value })} />
						<div className="text-xs text-slate-500 mt-1">{new Date(l.timestamp).toLocaleString()}</div>
					</div>
				))}
			</div>
		</div>
	)
}