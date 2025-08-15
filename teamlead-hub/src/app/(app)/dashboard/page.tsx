import Link from 'next/link'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export default async function DashboardPage() {
	const supabase = createServerSupabaseClient()
	const { data: tasks } = await supabase
		.from('tasks')
		.select('id,title,category,is_pinned,due_date,status')
		.order('is_pinned', { ascending: false })
		.limit(5)
	const { data: notes } = await supabase
		.from('notes')
		.select('id,title,tags,is_pinned,updated_at')
		.order('is_pinned', { ascending: false })
		.limit(5)
	const { data: issues } = await supabase
		.from('release_logs')
		.select('id,description,severity,timestamp')
		.order('timestamp', { ascending: false })
		.limit(5)

	return (
		<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			<section className="card p-4">
				<div className="flex items-center justify-between mb-3">
					<h2 className="font-medium">Today's Tasks</h2>
					<Link href="/tasks" className="text-sm text-blue-600">View all</Link>
				</div>
				<ul className="space-y-2 text-sm text-slate-700">
					{tasks?.map(t => (
						<li key={t.id} className="flex items-center justify-between">
							<span className="truncate mr-2">{t.title}</span>
							<span className="text-xs text-slate-500">{t.category}</span>
						</li>
					))}
					{!tasks?.length && <li className="text-slate-500">No tasks</li>}
				</ul>
			</section>

			<section className="card p-4">
				<div className="flex items-center justify-between mb-3">
					<h2 className="font-medium">Active Prod Issues</h2>
					<Link href="/release-log" className="text-sm text-blue-600">View all</Link>
				</div>
				<ul className="space-y-2 text-sm text-slate-700">
					{issues?.map(i => (
						<li key={i.id} className="flex items-center justify-between">
							<span className="truncate mr-2">{i.description}</span>
							<span className="text-xs text-slate-500">{i.severity}</span>
						</li>
					))}
					{!issues?.length && <li className="text-slate-500">No issues</li>}
				</ul>
			</section>

			<section className="card p-4 lg:col-span-1 md:col-span-2">
				<div className="flex items-center justify-between mb-3">
					<h2 className="font-medium">Recent Notes</h2>
					<Link href="/notes" className="text-sm text-blue-600">View</Link>
				</div>
				<ul className="space-y-2 text-sm text-slate-700">
					{notes?.map(n => (
						<li key={n.id} className="flex items-center justify-between">
							<span className="truncate mr-2">{n.title}</span>
							<span className="text-xs text-slate-500">{Array.isArray((n as any).tags) ? (n as any).tags.join(', ') : ''}</span>
						</li>
					))}
					{!notes?.length && <li className="text-slate-500">No notes</li>}
				</ul>
			</section>
		</div>
	)
}