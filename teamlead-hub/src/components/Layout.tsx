import Sidebar from '@/components/Sidebar'
import Link from 'next/link'

export default function LayoutShell({ children }: { children: React.ReactNode }) {
	return (
		<div className="min-h-screen grid grid-cols-1 md:grid-cols-[15rem_1fr]">
			<Sidebar />
			<div className="flex flex-col min-h-screen">
				<header className="border-b border-slate-200 sticky top-0 bg-white/80 backdrop-blur z-10">
					<div className="container-responsive py-3 flex items-center justify-between gap-3">
						<div className="flex items-center gap-3">
							<Link href="/dashboard" className="font-medium">Dashboard</Link>
							<Link href="/tasks" className="text-slate-600 hover:text-slate-900">Tasks</Link>
							<Link href="/notes" className="text-slate-600 hover:text-slate-900">Notes</Link>
							<Link href="/release-log" className="text-slate-600 hover:text-slate-900">Release</Link>
						</div>
						<div className="flex items-center gap-2">
							<Link href="/search" className="text-sm text-slate-600 hover:text-slate-900">Search</Link>
							{/* user menu on authed pages */}
						</div>
					</div>
				</header>
				<main className="container-responsive py-6 flex-1">{children}</main>
			</div>
		</div>
	)
}