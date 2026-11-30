'use client'

import { CheckCircle, Circle, AlertCircle, Clock } from 'lucide-react'
import { Task } from '@/types/task'

interface TaskListProps {
  tasks: Task[]
  onToggleStatus: (id: string) => void
  onEdit: (task: Task) => void
}

const STATUS_ICONS = {
  not_started: Circle,
  in_progress: Clock,
  blocked: AlertCircle,
  done: CheckCircle,
}

const STATUS_COLORS = {
  not_started: 'text-gray-400',
  in_progress: 'text-blue-500',
  blocked: 'text-red-500',
  done: 'text-green-500',
}

const PRIORITY_COLORS = {
  low: 'bg-gray-200 text-gray-700',
  medium: 'bg-blue-200 text-blue-700',
  high: 'bg-orange-200 text-orange-700',
  urgent: 'bg-red-200 text-red-700',
}

const CATEGORY_EMOJIS: Record<string, string> = {
  personal: '👤',
  work: '💼',
  health: '🏃',
  finance: '💰',
  learning: '📚',
  social: '❤️',
  errands: '🛒',
}

export default function TaskList({ tasks, onToggleStatus, onEdit }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">No tasks yet</p>
        <p className="text-sm mt-1">Create your first task to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => {
        const StatusIcon = STATUS_ICONS[task.status]
        return (
          <div
            key={task.id}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onEdit(task)}
          >
            <div className="flex items-start gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleStatus(task.id)
                }}
                className={`mt-1 ${STATUS_COLORS[task.status]}`}
              >
                <StatusIcon className="w-5 h-5" />
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className={`font-medium ${task.status === 'done' ? 'line-through text-gray-500' : ''}`}>
                    {task.title}
                  </h3>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${PRIORITY_COLORS[task.priority]}`}>
                    {task.priority}
                  </span>
                </div>

                {task.description && (
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">{task.description}</p>
                )}

                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>{CATEGORY_EMOJIS[task.category] || '📌'} {task.category}</span>
                  <span>⏱ {task.estimated_hours}h</span>
                  {task.due_date && <span>📅 {new Date(task.due_date).toLocaleDateString()}</span>}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
