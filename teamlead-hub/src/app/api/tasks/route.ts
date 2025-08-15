import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export async function GET() {
	const supabase = createServerSupabaseClient()
	const { data, error } = await supabase.from('tasks').select('*').order('created_at', { ascending: false })
	if (error) return NextResponse.json({ error: error.message }, { status: 500 })
	return NextResponse.json({ data })
}

export async function POST(request: Request) {
	const body = await request.json()
	const supabase = createServerSupabaseClient()
	const { data, error } = await supabase.from('tasks').insert(body).select('*').single()
	if (error) return NextResponse.json({ error: error.message }, { status: 500 })
	return NextResponse.json({ data })
}