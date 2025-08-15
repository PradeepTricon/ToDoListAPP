"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const nav = [
	{ href: '/dashboard', label: 'Dashboard' },
	{ href: '/tasks', label: 'Tasks' },
	{ href: '/notes', label: 'Notes' },
	{ href: '/release-log', label: 'Release Log' },
	{ href: '/search', label: 'Search' },
]

export default function Sidebar() {
	const pathname = usePathname()
	const [open, setOpen] = useState(false)
	return (
		<aside className="border-r border-slate-200 min-h-screen w-60 hidden md:block">
			<div className="p-4">
				<Link href="/dashboard" className="text-xl font-semibold">TeamLead</Link>
			</div>
			<nav className="px-2 py-4 space-y-1">
				{nav.map(item => (
					<Link key={item.href} href={item.href} className={cn(
						'block rounded-md px-3 py-2 text-sm hover:bg-slate-100',
						pathname?.startsWith(item.href) ? 'bg-slate-100 font-medium' : 'text-slate-700'
					)}>
						{item.label}
					</Link>
				))}
			</nav>
		</aside>
	)
}