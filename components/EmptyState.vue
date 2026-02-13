<script setup lang="ts">
defineProps<{
  variant: 'no-lists' | 'no-tasks' | 'all-done'
}>()

const content = {
  'no-lists': {
    emoji: '🗂️',
    title: 'No lists yet',
    description: 'Create your first list to start organizing your tasks. Every great plan starts with a single list.',
  },
  'no-tasks': {
    emoji: '✨',
    title: 'This list is empty',
    description: 'Add a task below to get started. What needs doing today?',
  },
  'all-done': {
    emoji: '🎉',
    title: 'All done!',
    description: 'You\'ve completed everything in this list. Take a well-earned break — or add something new.',
  },
}
</script>

<template>
  <div class="flex flex-col items-center justify-center py-16 px-4 text-center">
    <span class="text-5xl mb-4 block" style="filter: saturate(0.8)">{{ content[variant].emoji }}</span>
    <h3 class="text-lg font-semibold mb-2">{{ content[variant].title }}</h3>
    <p class="text-sm max-w-xs" style="color: var(--ink-muted)">{{ content[variant].description }}</p>
  </div>
</template>
