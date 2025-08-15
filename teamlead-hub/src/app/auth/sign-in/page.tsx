"use client"

import { useState } from 'react'
import { createBrowserSupabaseClient } from '@/lib/supabase-browser'
import { useRouter } from 'next/navigation'

export default function SignInPage() {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
	const router = useRouter()

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault()
		setError('')
		setLoading(true)
		try {
			const supabase = createBrowserSupabaseClient()
			const { error } = await supabase.auth.signInWithPassword({ email, password })
			if (error) throw error
			router.push('/dashboard')
		} catch (err: any) {
			setError(err.message || 'Failed to sign in')
		} finally {
			setLoading(false)
		}
	}

	return (
		<form className="space-y-4" onSubmit={onSubmit}>
			<h1 className="text-xl font-medium">Sign in</h1>
			{error && <div className="text-sm text-red-600">{error}</div>}
			<div>
				<label className="block text-xs text-slate-500">Email</label>
				<input type="email" className="input" value={email} onChange={e => setEmail(e.target.value)} required />
			</div>
			<div>
				<label className="block text-xs text-slate-500">Password</label>
				<input type="password" className="input" value={password} onChange={e => setPassword(e.target.value)} required />
			</div>
			<button type="submit" className="btn" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
		</form>
	)
}