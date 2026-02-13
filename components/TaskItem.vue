<script setup lang="ts">
const props = defineProps<{
  id: string
  title: string
  note: string | null
  completed: boolean
  dueDate: string | null
  priority: 'none' | 'low' | 'medium' | 'high'
}>()

const emit = defineEmits<{
  toggle: []
  edit: []
  delete: []
}>()

const showActions = ref(false)

const formattedDueDate = computed(() => {
  if (!props.dueDate) return null
  const date = new Date(props.dueDate)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  if (date.toDateString() === today.toDateString()) return 'Today'
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow'

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
})

const isOverdue = computed(() => {
  if (!props.dueDate || props.completed) return false
  return new Date(props.dueDate) < new Date(new Date().toDateString())
})
</script>

<template>
  <div
    class="group flex items-start gap-3 px-4 py-3 rounded-btn transition-all duration-200"
    :class="[
      `priority-${priority}`,
      completed ? 'task-completed' : '',
    ]"
    :style="{ background: 'var(--surface-raised)' }"
    @mouseenter="showActions = true"
    @mouseleave="showActions = false"
  >
    <!-- Checkbox -->
    <label class="task-checkbox mt-0.5">
      <input
        type="checkbox"
        :checked="completed"
        @change="emit('toggle')"
      />
      <span class="checkmark" />
    </label>

    <!-- Content -->
    <div class="flex-1 min-w-0" @click="emit('edit')">
      <p
        class="text-sm cursor-pointer task-title transition-all duration-300"
        :style="{ color: completed ? 'var(--ink-faint)' : 'var(--ink)' }"
      >
        {{ title }}
      </p>
      <div v-if="(note || dueDate || priority !== 'none') && !completed" class="flex items-center gap-2 mt-1.5 flex-wrap">
        <span
          v-if="formattedDueDate"
          class="inline-flex items-center gap-1 text-xs"
          :style="{ color: isOverdue ? 'var(--priority-high)' : 'var(--ink-muted)' }"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          {{ formattedDueDate }}
        </span>
        <PriorityBadge :priority="priority" />
        <span v-if="note" class="text-xs" style="color: var(--ink-faint)">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="17" y1="10" x2="3" y2="10" /><line x1="21" y1="6" x2="3" y2="6" /><line x1="21" y1="14" x2="3" y2="14" /><line x1="17" y1="18" x2="3" y2="18" />
          </svg>
        </span>
      </div>
    </div>

    <!-- Actions -->
    <Transition name="fade">
      <button
        v-if="showActions"
        @click.stop="emit('delete')"
        class="p-1.5 rounded hover:bg-black/5 dark:hover:bg-white/5 transition-colors mt-0.5"
        style="color: var(--ink-faint)"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </Transition>
  </div>
</template>
