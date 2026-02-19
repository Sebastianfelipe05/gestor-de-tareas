<script setup lang="ts">
import type { Task, TaskStatus } from '@/modules/tasks/domain/entities/Task.interface'

defineProps<{ task: Task }>()

const emit = defineEmits<{
  edit: [task: Task]
  delete: [taskId: string]
  toggleStatus: [payload: { taskId: string; status: TaskStatus }]
}>()

const statusLabels: Record<TaskStatus, string> = {
  'pending': 'Pendiente',
  'in-progress': 'En progreso',
  'done': 'Hecho',
}

const statusDot: Record<TaskStatus, string> = {
  'pending': 'bg-warning',
  'in-progress': 'bg-info',
  'done': 'bg-success',
}

const priorityBorder = {
  low: 'border-l-base-300',
  medium: 'border-l-warning',
  high: 'border-l-error',
}

const priorityLabels = {
  low: 'Baja',
  medium: 'Media',
  high: 'Alta',
}

const priorityBadge = {
  low: 'bg-base-200 text-base-content/60',
  medium: 'bg-warning/10 text-warning',
  high: 'bg-error/10 text-error',
}

const nextStatus: Record<TaskStatus, TaskStatus> = {
  'pending': 'in-progress',
  'in-progress': 'done',
  'done': 'pending',
}
</script>

<template>
  <div
    class="bg-base-100 rounded-xl border-l-4 border border-base-200 p-4 hover:shadow-md transition-all duration-200 flex flex-col gap-3"
    :class="priorityBorder[task.priority]"
  >
    <!-- Header -->
    <div class="flex items-start justify-between gap-2">
      <h3 class="font-semibold text-sm leading-snug flex-1">{{ task.title }}</h3>
      <div class="flex gap-0.5 shrink-0">
        <button
          class="btn btn-ghost btn-xs text-base-content/40 hover:text-primary"
          title="Editar"
          @click="emit('edit', task)"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        </button>
        <button
          class="btn btn-ghost btn-xs text-base-content/40 hover:text-error"
          title="Eliminar"
          @click="emit('delete', task.docId!)"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
        </button>
      </div>
    </div>

    <!-- Description -->
    <p v-if="task.description" class="text-xs text-base-content/50 leading-relaxed">
      {{ task.description }}
    </p>

    <!-- Footer -->
    <div class="flex items-center justify-between gap-2 mt-auto pt-1 border-t border-base-200">
      <button
        class="flex items-center gap-1.5 text-xs font-medium hover:opacity-80 transition-opacity"
        :title="`Cambiar a ${statusLabels[nextStatus[task.status]]}`"
        @click="emit('toggleStatus', { taskId: task.docId!, status: nextStatus[task.status] })"
      >
        <span class="w-2 h-2 rounded-full" :class="statusDot[task.status]"></span>
        {{ statusLabels[task.status] }}
      </button>

      <span class="text-xs px-2 py-0.5 rounded-full font-medium" :class="priorityBadge[task.priority]">
        {{ priorityLabels[task.priority] }}
      </span>
    </div>
  </div>
</template>
