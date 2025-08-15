import Link from 'next/link'

export default function Home() {
	return (
		<main className="container-responsive py-16">
			<h1 className="text-3xl font-semibold mb-6">TeamLead Hub</h1>
			<p className="text-slate-600 mb-8 max-w-2xl">
				Track tasks, issues, meetings, and releases in one place.
			</p>
			<div className="flex gap-3">
				<Link href="/auth/sign-in" className="btn">Sign in</Link>
				<Link href="/auth/sign-up" className="btn bg-slate-100 text-slate-900 hover:bg-slate-200">Sign up</Link>
			</div>
		</main>
	)
}