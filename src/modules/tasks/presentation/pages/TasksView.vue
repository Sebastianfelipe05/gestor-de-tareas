<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useTasks } from '@/modules/tasks/composables/useTasksQuery'
import TaskList from '@/modules/tasks/presentation/components/TaskList.vue'
import CreateTaskModal from '@/modules/tasks/presentation/components/CreateTaskModal.vue'
import EditTaskModal from '@/modules/tasks/presentation/components/EditTaskModal.vue'
import type { Task } from '@/modules/tasks/domain/entities/Task.interface'

const authStore = useAuthStore()
const userId = authStore.user!.uid

const { useTasksQuery, useCreateTaskQuery, useUpdateTaskQuery, useDeleteTaskQuery } = useTasks(userId)

const { data: tasks, isLoading } = useTasksQuery()
const { mutate: createTask, isPending: isCreating } = useCreateTaskQuery()
const { mutate: updateTask } = useUpdateTaskQuery()
const { mutate: deleteTask } = useDeleteTaskQuery()

const showCreateModal = ref(false)
const taskToEdit = ref<Task | null>(null)

const stats = computed(() => ({
  total: tasks.value?.length ?? 0,
  pending: tasks.value?.filter(t => t.status === 'pending').length ?? 0,
  inProgress: tasks.value?.filter(t => t.status === 'in-progress').length ?? 0,
  done: tasks.value?.filter(t => t.status === 'done').length ?? 0,
}))
</script>

<template>
  <div>
    <!-- Header -->
    <div class="flex items-start justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold tracking-tight">Mis tareas</h1>
        <p class="text-base-content/50 text-sm mt-1">Gestiona y organiza tu trabajo</p>
      </div>
      <button class="btn btn-primary btn-sm gap-2" @click="showCreateModal = true">
        <span class="text-lg leading-none">+</span>
        Nueva tarea
      </button>
    </div>

    <!-- Stats -->
    <div v-if="!isLoading && stats.total > 0" class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
      <div class="bg-base-100 rounded-xl p-4 border border-base-200">
        <p class="text-2xl font-bold">{{ stats.total }}</p>
        <p class="text-xs text-base-content/50 mt-0.5">Total</p>
      </div>
      <div class="bg-base-100 rounded-xl p-4 border border-base-200">
        <p class="text-2xl font-bold text-warning">{{ stats.pending }}</p>
        <p class="text-xs text-base-content/50 mt-0.5">Pendientes</p>
      </div>
      <div class="bg-base-100 rounded-xl p-4 border border-base-200">
        <p class="text-2xl font-bold text-info">{{ stats.inProgress }}</p>
        <p class="text-xs text-base-content/50 mt-0.5">En progreso</p>
      </div>
      <div class="bg-base-100 rounded-xl p-4 border border-base-200">
        <p class="text-2xl font-bold text-success">{{ stats.done }}</p>
        <p class="text-xs text-base-content/50 mt-0.5">Completadas</p>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="isLoading" class="flex justify-center py-20">
      <span class="loading loading-spinner loading-md text-primary"></span>
    </div>

    <TaskList
      v-else
      :tasks="tasks ?? []"
      @edit="taskToEdit = $event"
      @delete="deleteTask($event)"
      @toggle-status="({ taskId, status }) => updateTask({ taskId, data: { status } })"
    />

    <CreateTaskModal
      v-if="showCreateModal"
      :user-id="userId"
      :is-loading="isCreating"
      @submit="(data) => { createTask(data); showCreateModal = false }"
      @close="showCreateModal = false"
    />

    <EditTaskModal
      v-if="taskToEdit"
      :task="taskToEdit"
      @submit="({ taskId, data }) => { updateTask({ taskId, data }); taskToEdit = null }"
      @close="taskToEdit = null"
    />
  </div>
</template>
