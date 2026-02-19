import type { Timestamp } from 'firebase/firestore'

export type TaskStatus = 'pending' | 'in-progress' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task {
  docId?: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  userId: string
  createdAt?: Timestamp
  updatedAt?: Timestamp
}
