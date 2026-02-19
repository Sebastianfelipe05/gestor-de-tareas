import { doc } from 'firebase/firestore'
import { db } from '@/config/firebase/config'
import { BaseRepository } from '@/modules/core/infrastructure/BaseRepository'
import type { Task } from '@/modules/tasks/domain/entities/Task.interface'

export class TasksRepository extends BaseRepository<Task> {
  private static instance: TasksRepository

  constructor() {
    super('tasks')
  }

  static getInstance(): TasksRepository {
    if (!this.instance) {
      this.instance = new TasksRepository()
    }
    return this.instance
  }

  private getPath(userId: string): string {
    return `users/${userId}/tasks`
  }

  async getTasks(userId: string): Promise<Task[]> {
    return this.getAll(
      { orderBy: [{ field: 'createdAt', direction: 'desc' }] },
      this.getPath(userId),
    )
  }

  async createTask(userId: string, data: Omit<Task, 'docId' | 'createdAt' | 'updatedAt'>): Promise<string> {
    return this.create(this.getPath(userId), data)
  }

  async updateTask(userId: string, taskId: string, data: Partial<Omit<Task, 'docId' | 'createdAt'>>): Promise<void> {
    const docRef = doc(db, this.getPath(userId), taskId)
    return this.update(docRef, data)
  }

  async deleteTask(userId: string, taskId: string): Promise<void> {
    const docRef = doc(db, this.getPath(userId), taskId)
    return this.delete(docRef)
  }
}
