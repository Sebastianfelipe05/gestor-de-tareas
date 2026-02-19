<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Task, TaskPriority, TaskStatus } from '@/modules/tasks/domain/entities/Task.interface'

const props = defineProps<{ task: Task }>()

const emit = defineEmits<{
  submit: [payload: { taskId: string; data: Partial<Task> }]
  close: []
}>()

const title = ref(props.task.title)
const description = ref(props.task.description ?? '')
const status = ref<TaskStatus>(props.task.status)
const priority = ref<TaskPriority>(props.task.priority)

watch(() => props.task, (t) => {
  title.value = t.title
  description.value = t.description ?? ''
  status.value = t.status
  priority.value = t.priority
})

function handleSubmit() {
  if (!title.value.trim()) return
  emit('submit', {
    taskId: props.task.docId!,
    data: {
      title: title.value.trim(),
      description: description.value.trim() || undefined,
      status: status.value,
      priority: priority.value,
    },
  })
}
</script>

<template>
  <div class="modal modal-open">
    <div class="modal-box max-w-md p-0 overflow-hidden">
      <!-- Header -->
      <div class="flex items-center justify-between px-6 py-4 border-b border-base-200">
        <div class="flex items-center gap-2">
          <div class="w-7 h-7 bg-primary/10 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </div>
          <h3 class="font-bold text-base">Editar tarea</h3>
        </div>
        <button class="btn btn-ghost btn-xs btn-circle" @click="emit('close')">✕</button>
      </div>

      <!-- Body -->
      <form class="flex flex-col gap-4 px-6 py-5" @submit.prevent="handleSubmit">
        <div class="flex flex-col gap-1.5">
          <label class="text-sm font-medium">Título <span class="text-error">*</span></label>
          <input
            v-model="title"
            type="text"
            placeholder="Título de la tarea"
            class="input input-bordered w-full"
            required
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="text-sm font-medium">Descripción <span class="text-base-content/40 font-normal">(opcional)</span></label>
          <textarea
            v-model="description"
            placeholder="Agrega más detalles..."
            class="textarea textarea-bordered w-full resize-none"
            rows="3"
          ></textarea>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium">Estado</label>
            <select v-model="status" class="select select-bordered w-full">
              <option value="pending">Pendiente</option>
              <option value="in-progress">En progreso</option>
              <option value="done">Hecho</option>
            </select>
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium">Prioridad</label>
            <select v-model="priority" class="select select-bordered w-full">
              <option value="low">Baja</option>
              <option value="medium">Media</option>
              <option value="high">Alta</option>
            </select>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex gap-2 justify-end pt-1">
          <button type="button" class="btn btn-ghost btn-sm" @click="emit('close')">Cancelar</button>
          <button type="submit" class="btn btn-primary btn-sm">Guardar cambios</button>
        </div>
      </form>
    </div>
    <div class="modal-backdrop" @click="emit('close')"></div>
  </div>
</template>
