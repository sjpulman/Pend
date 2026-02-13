<script setup lang="ts">
const props = defineProps<{
  id: string
  title: string
  color: string
  icon: string
  taskCount: number
  active: boolean
}>()

const emit = defineEmits<{
  select: []
  delete: []
}>()

const showDelete = ref(false)
</script>

<template>
  <button
    @click="emit('select')"
    @mouseenter="showDelete = true"
    @mouseleave="showDelete = false"
    class="w-full flex items-center gap-3 px-3 py-2.5 rounded-btn text-left transition-all duration-150 group relative"
    :style="{
      background: active ? 'var(--sidebar-active)' : 'transparent',
      color: active ? 'var(--accent)' : 'var(--ink)',
    }"
  >
    <span
      class="w-2.5 h-2.5 rounded-full flex-shrink-0 transition-transform duration-200"
      :style="{ background: color, transform: active ? 'scale(1.2)' : 'scale(1)' }"
    />
    <span class="text-sm mr-1">{{ icon }}</span>
    <span class="text-sm font-medium truncate flex-1">{{ title }}</span>
    <Transition name="fade">
      <button
        v-if="showDelete && !active"
        @click.stop="emit('delete')"
        class="absolute right-2 p-1 rounded hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
        style="color: var(--ink-faint)"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <span
        v-else
        class="text-xs tabular-nums px-1.5 py-0.5 rounded-full"
        :style="{ background: active ? 'var(--accent)' : 'var(--border)', color: active ? '#fff' : 'var(--ink-muted)' }"
      >
        {{ taskCount }}
      </span>
    </Transition>
  </button>
</template>
