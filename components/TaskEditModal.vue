<script setup lang="ts">
const props = defineProps<{
  open: boolean
  task: {
    id: string
    title: string
    note: string | null
    dueDate: string | null
    priority: 'none' | 'low' | 'medium' | 'high'
  } | null
}>()

const emit = defineEmits<{
  close: []
  save: [data: { title: string; note: string | null; dueDate: string | null; priority: string }]
}>()

const title = ref('')
const note = ref('')
const dueDate = ref('')
const priority = ref('none')

watch(() => props.task, (task) => {
  if (task) {
    title.value = task.title
    note.value = task.note || ''
    dueDate.value = task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
    priority.value = task.priority
  }
}, { immediate: true })

function handleSubmit() {
  if (!title.value.trim()) return
  emit('save', {
    title: title.value.trim(),
    note: note.value.trim() || null,
    dueDate: dueDate.value ? new Date(dueDate.value).toISOString() : null,
    priority: priority.value,
  })
}
</script>

<template>
  <Teleport to="body">
    <Transition name="backdrop">
      <div
        v-if="open"
        class="fixed inset-0 z-40"
        style="background: rgba(0, 0, 0, 0.3); backdrop-filter: blur(2px)"
        @click="emit('close')"
      />
    </Transition>
    <Transition name="modal">
      <div v-if="open && task" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="card p-6 w-full max-w-md" style="box-shadow: var(--shadow-overlay)" @click.stop>
          <h3 class="text-lg font-semibold mb-4">Edit task</h3>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-1.5" style="color: var(--ink-muted)">Title</label>
              <input v-model="title" type="text" class="input-field" />
            </div>

            <div>
              <label class="block text-sm font-medium mb-1.5" style="color: var(--ink-muted)">Note</label>
              <textarea v-model="note" rows="3" class="input-field resize-none" placeholder="Add details..." />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-sm font-medium mb-1.5" style="color: var(--ink-muted)">Due date</label>
                <input v-model="dueDate" type="date" class="input-field" />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1.5" style="color: var(--ink-muted)">Priority</label>
                <select v-model="priority" class="input-field">
                  <option value="none">None</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div class="flex gap-2 pt-2">
              <button type="button" @click="emit('close')" class="btn-secondary flex-1">Cancel</button>
              <button type="submit" class="btn-primary flex-1" :disabled="!title.trim()">Save</button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
