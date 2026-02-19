import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { toast } from 'vue3-toastify'
import { TasksRepository } from '@/modules/tasks/infrastructure/firebase/TasksRepository'
import type { Task } from '@/modules/tasks/domain/entities/Task.interface'

const tasksRepo = TasksRepository.getInstance()

type UpdatePayload = { taskId: string; data: Partial<Task> }
type MutateContext = { previous: Task[] | undefined }

export const useTasks = (userId: string) => {
  const KEY = 'tasks'
  const queryClient = useQueryClient()

  const useTasksQuery = () =>
    useQuery({
      queryKey: [KEY, userId],
      queryFn: () => tasksRepo.getTasks(userId),
      enabled: !!userId,
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
    })

  const useCreateTaskQuery = () =>
    useMutation<string, Error, Omit<Task, 'docId' | 'createdAt' | 'updatedAt'>>({
      mutationFn: (data) => tasksRepo.createTask(userId, data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [KEY, userId] })
        toast.success('Tarea creada')
      },
      onError: (error) => toast.error(`Error: ${error.message}`),
    })

  const useUpdateTaskQuery = () =>
    useMutation<void, Error, UpdatePayload, MutateContext>({
      mutationFn: ({ taskId, data }) => tasksRepo.updateTask(userId, taskId, data),
      onMutate: async ({ taskId, data }) => {
        await queryClient.cancelQueries({ queryKey: [KEY, userId] })
        const previous = queryClient.getQueryData<Task[]>([KEY, userId])
        queryClient.setQueryData([KEY, userId], (old: Task[] | undefined) =>
          old ? old.map((t) => (t.docId === taskId ? { ...t, ...data } : t)) : [],
        )
        return { previous }
      },
      onError: (_error, _vars, context) => {
        if (context?.previous) queryClient.setQueryData([KEY, userId], context.previous)
        toast.error('Error al actualizar la tarea')
      },
      onSuccess: () => toast.success('Tarea actualizada'),
      onSettled: () => queryClient.invalidateQueries({ queryKey: [KEY, userId] }),
    })

  const useDeleteTaskQuery = () =>
    useMutation<void, Error, string, MutateContext>({
      mutationFn: (taskId) => tasksRepo.deleteTask(userId, taskId),
      onMutate: async (taskId) => {
        await queryClient.cancelQueries({ queryKey: [KEY, userId] })
        const previous = queryClient.getQueryData<Task[]>([KEY, userId])
        queryClient.setQueryData([KEY, userId], (old: Task[] | undefined) =>
          old ? old.filter((t) => t.docId !== taskId) : [],
        )
        return { previous }
      },
      onError: (_error, _vars, context) => {
        if (context?.previous) queryClient.setQueryData([KEY, userId], context.previous)
        toast.error('Error al eliminar la tarea')
      },
      onSuccess: () => toast.success('Tarea eliminada'),
      onSettled: () => queryClient.invalidateQueries({ queryKey: [KEY, userId] }),
    })

  return { useTasksQuery, useCreateTaskQuery, useUpdateTaskQuery, useDeleteTaskQuery }
}
