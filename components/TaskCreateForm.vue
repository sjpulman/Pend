<script setup lang="ts">
const emit = defineEmits<{
  create: [data: { title: string; note?: string; dueDate?: string; priority?: string }]
}>()

const title = ref('')
const note = ref('')
const dueDate = ref('')
const priority = ref('none')
const expanded = ref(false)

function handleSubmit() {
  if (!title.value.trim()) return

  const data: any = { title: title.value.trim() }
  if (note.value.trim()) data.note = note.value.trim()
  if (dueDate.value) data.dueDate = new Date(dueDate.value).toISOString()
  if (priority.value !== 'none') data.priority = priority.value

  emit('create', data)

  title.value = ''
  note.value = ''
  dueDate.value = ''
  priority.value = 'none'
  expanded.value = false
}

function handleBlur(e: FocusEvent) {
  const target = e.relatedTarget as HTMLElement | null
  if (target?.closest('.task-create-form')) return
  if (!title.value && !note.value && !dueDate.value && priority.value === 'none') {
    expanded.value = false
  }
}
</script>

<template>
  <form
    @submit.prevent="handleSubmit"
    class="task-create-form card overflow-hidden transition-all duration-200"
    :style="{ boxShadow: expanded ? 'var(--shadow-lifted)' : 'var(--shadow-card)' }"
  >
    <div class="flex items-center gap-3 px-4 py-3">
      <span style="color: var(--accent)">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </span>
      <input
        v-model="title"
        type="text"
        placeholder="Add a task..."
        class="flex-1 bg-transparent text-sm outline-none"
        style="color: var(--ink)"
        @focus="expanded = true"
        @blur="handleBlur"
      />
      <Transition name="fade">
        <button
          v-if="title.trim()"
          type="submit"
          class="btn-primary !py-1.5 !px-3 text-xs"
        >
          Add
        </button>
      </Transition>
    </div>

    <Transition name="slide-up">
      <div v-if="expanded" class="px-4 pb-3 pt-0 space-y-3">
        <textarea
          v-model="note"
          placeholder="Add a note..."
          rows="2"
          class="input-field text-sm resize-none"
          @blur="handleBlur"
        />
        <div class="flex items-center gap-3 flex-wrap">
          <div class="flex items-center gap-2">
            <label class="text-xs font-medium" style="color: var(--ink-muted)">Due</label>
            <input
              v-model="dueDate"
              type="date"
              class="input-field !py-1 !px-2 text-xs"
              style="max-width: 140px"
              @blur="handleBlur"
            />
          </div>
          <div class="flex items-center gap-2">
            <label class="text-xs font-medium" style="color: var(--ink-muted)">Priority</label>
            <select
              v-model="priority"
              class="input-field !py-1 !px-2 text-xs"
              style="max-width: 100px"
              @blur="handleBlur"
            >
              <option value="none">None</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>
      </div>
    </Transition>
  </form>
</template>
