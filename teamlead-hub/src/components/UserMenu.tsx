"use client"

import { createBrowserSupabaseClient } from '@/lib/supabase-browser'
import { useRouter } from 'next/navigation'

export default function UserMenu() {
	const router = useRouter()
	async function signOut() {
		const supabase = createBrowserSupabaseClient()
		await supabase.auth.signOut()
		router.push('/auth/sign-in')
	}
	return (
		<button onClick={signOut} className="text-sm text-slate-600 hover:text-slate-900">Sign out</button>
	)
}