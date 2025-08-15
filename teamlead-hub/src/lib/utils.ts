import { clsx } from 'clsx'
import { format, isToday, isFuture } from 'date-fns'

export function cn(...inputs: any[]) {
	return clsx(inputs)
}

export function formatDate(date: string | Date | null | undefined) {
	if (!date) return ''
	const d = typeof date === 'string' ? new Date(date) : date
	return format(d, 'yyyy-MM-dd')
}

export function isDueToday(date?: string | null) {
	if (!date) return false
	return isToday(new Date(date))
}

export function isUpcoming(date?: string | null) {
	if (!date) return false
	return isFuture(new Date(date))
}