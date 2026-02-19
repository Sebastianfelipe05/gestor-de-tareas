<script setup lang="ts">
import type { Task, TaskStatus } from '@/modules/tasks/domain/entities/Task.interface'
import TaskCard from './TaskCard.vue'

defineProps<{ tasks: Task[] }>()

defineEmits<{
  edit: [task: Task]
  delete: [taskId: string]
  toggleStatus: [payload: { taskId: string; status: TaskStatus }]
}>()
</script>

<template>
  <!-- Empty state -->
  <div v-if="tasks.length === 0" class="flex flex-col items-center justify-center py-24 text-center">
    <div class="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
      </svg>
    </div>
    <p class="font-semibold text-base">Sin tareas por ahora</p>
    <p class="text-sm text-base-content/50 mt-1">Crea tu primera tarea para empezar</p>
  </div>

  <!-- Grid -->
  <div v-else class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    <TaskCard
      v-for="task in tasks"
      :key="task.docId"
      :task="task"
      @edit="$emit('edit', $event)"
      @delete="$emit('delete', $event)"
      @toggle-status="$emit('toggleStatus', $event)"
    />
  </div>
</template>
