<script setup lang="ts">
defineProps<{ priority: 'none' | 'low' | 'medium' | 'high' }>()

const styles: Record<string, { bg: string; text: string; label: string }> = {
  high: { bg: 'rgba(220, 38, 38, 0.1)', text: 'var(--priority-high)', label: 'High' },
  medium: { bg: 'rgba(234, 88, 12, 0.1)', text: 'var(--priority-medium)', label: 'Medium' },
  low: { bg: 'rgba(37, 99, 235, 0.1)', text: 'var(--priority-low)', label: 'Low' },
}
</script>

<template>
  <span
    v-if="priority !== 'none' && styles[priority]"
    class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
    :style="{ background: styles[priority].bg, color: styles[priority].text }"
  >
    {{ styles[priority].label }}
  </span>
</template>
