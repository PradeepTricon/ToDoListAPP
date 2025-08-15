"use client"

import dynamic from 'next/dynamic'
import { useEffect, useMemo, useState } from 'react'
import type { Note } from '@/lib/types'
import jsPDF from 'jspdf'

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })
import 'react-quill/dist/quill.snow.css'

const defaultNotes: Note[] = [
	{
		id: 'n1',
		user_id: 'me',
		title: 'One-on-one with Alex',
		content: '<p>Discuss performance goals and blockers.</p>',
		tags: ['1:1','people'],
		is_pinned: true,
		updated_at: new Date().toISOString(),
	},
]

export default function NotesPage() {
	const [notes, setNotes] = useState<Note[]>(defaultNotes)
	const [selectedId, setSelectedId] = useState<string>(defaultNotes[0]?.id || '')
	const [query, setQuery] = useState('')

	const selected = useMemo(() => notes.find(n => n.id === selectedId), [notes, selectedId])

	useEffect(() => {
		const i = setInterval(() => {
			// autosave mock
		}, 2000)
		return () => clearInterval(i)
	}, [])

	function addNote() {
		const n: Note = {
			id: crypto.randomUUID(),
			user_id: 'me',
			title: 'Untitled',
			content: '',
			tags: [],
			is_pinned: false,
			updated_at: new Date().toISOString(),
		}
		setNotes(prev => [n, ...prev])
		setSelectedId(n.id)
	}

	function updateNote(id: string, patch: Partial<Note>) {
		setNotes(prev => prev.map(n => (n.id === id ? { ...n, ...patch, updated_at: new Date().toISOString() } : n)))
	}

	function deleteNote(id: string) {
		const idx = notes.findIndex(n => n.id === id)
		setNotes(prev => prev.filter(n => n.id !== id))
		if (selectedId === id) {
			const next = notes[idx + 1] || notes[idx - 1]
			setSelectedId(next?.id || '')
		}
	}

	function exportPDF(note: Note) {
		const doc = new jsPDF()
		doc.html(`<h1>${note.title}</h1>${note.content}`, {
			callback: d => d.save(`${note.title}.pdf`),
			x: 10,
			y: 10,
		})
	}

	function exportText(note: Note) {
		const el = document.createElement('a')
		const htmlToText = note.content.replace(/<[^>]+>/g, '')
		const file = new Blob([`${note.title}\n\n${htmlToText}`], { type: 'text/plain' })
		el.href = URL.createObjectURL(file)
		el.download = `${note.title}.txt`
		document.body.appendChild(el)
		el.click()
		document.body.removeChild(el)
	}

	const filtered = useMemo(() => {
		return notes.filter(n =>
			(query ? (n.title + ' ' + n.tags.join(' ')).toLowerCase().includes(query.toLowerCase()) : true)
		)
	}, [notes, query])

	return (
		<div className="grid grid-cols-1 md:grid-cols-[18rem_1fr] gap-4">
			<div className="card p-3">
				<div className="flex items-center gap-2 mb-2">
					<input className="input" placeholder="Search notes" value={query} onChange={e => setQuery(e.target.value)} />
					<button className="btn" onClick={addNote}>New</button>
				</div>
				<ul className="divide-y divide-slate-200">
					{filtered.map(n => (
						<li key={n.id} className={`py-2 ${selectedId === n.id ? 'bg-slate-50' : ''}`}>
							<button onClick={() => setSelectedId(n.id)} className="w-full text-left">
								<div className="text-sm font-medium truncate">{n.title || 'Untitled'}</div>
								<div className="text-xs text-slate-500 truncate">{n.tags.join(', ')}</div>
							</button>
						</li>
					))}
				</ul>
			</div>
			<div className="card p-3 min-h-[60vh]">
				{selected ? (
					<div className="space-y-2">
						<input className="input" value={selected.title} onChange={e => updateNote(selected.id, { title: e.target.value })} />
						<ReactQuill theme="snow" value={selected.content} onChange={val => updateNote(selected.id, { content: val })} />
						<div className="flex items-center gap-2">
							<input className="input" placeholder="Add tags comma separated" value={selected.tags.join(', ')} onChange={e => updateNote(selected.id, { tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) })} />
							<button className="text-sm text-slate-600" onClick={() => updateNote(selected.id, { is_pinned: !selected.is_pinned })}>{selected.is_pinned ? 'Unpin' : 'Pin'}</button>
							<button className="text-sm text-red-600" onClick={() => deleteNote(selected.id)}>Delete</button>
							<button className="text-sm text-slate-600" onClick={() => exportText(selected)}>Export .txt</button>
							<button className="text-sm text-slate-600" onClick={() => exportPDF(selected)}>Export .pdf</button>
						</div>
					</div>
				) : (
					<div className="text-slate-500">Select a note</div>
				)}
			</div>
		</div>
	)
}