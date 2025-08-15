import LayoutShell from '@/components/Layout'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
	const supabase = createServerSupabaseClient()
	const { data: { user } } = await supabase.auth.getUser()
	if (!user) {
		redirect('/auth/sign-in')
	}
	return <LayoutShell>{children}</LayoutShell>
}