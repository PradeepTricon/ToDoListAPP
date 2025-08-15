export type Priority = 'High' | 'Medium' | 'Low'
export type Category = 'Release' | 'Prod Issue' | 'Daily Activity' | 'Meeting'
export type TaskStatus = 'Open' | 'In Progress' | 'Blocked' | 'Done'

export interface Task {
	id: string
	user_id: string
	title: string
	priority: Priority
	category: Category
	due_date: string | null
	status: TaskStatus
	is_completed: boolean
	is_pinned: boolean
	created_at: string
}

export interface Note {
	id: string
	user_id: string
	title: string
	content: string
	tags: string[]
	is_pinned: boolean
	updated_at: string
}

export type Severity = 'Critical' | 'High' | 'Medium' | 'Low'

export interface ReleaseLog {
	id: string
	user_id: string
	timestamp: string
	description: string
	resolution_steps: string
	severity: Severity
}