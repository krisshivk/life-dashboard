export interface Task {
  id: string
  title: string
  description?: string
  status: 'not_started' | 'in_progress' | 'blocked' | 'done'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  due_date?: string
  estimated_hours: number
  actual_hours?: number
  category: string
  parent_id?: string
  created_at: string
  updated_at: string
}

export interface TaskFormData {
  title: string
  description?: string
  status: Task['status']
  priority: Task['priority']
  due_date?: string
  estimated_hours: number
  category: string
  subtasks?: SubtaskFormData[]
}

export interface SubtaskFormData {
  title: string
  estimated_hours: number
  status: Task['status']
}

export type TaskCategory = 'personal' | 'work' | 'health' | 'finance' | 'learning' | 'social' | 'errands' | 'custom'
