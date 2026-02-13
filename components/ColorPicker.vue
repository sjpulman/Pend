<script setup lang="ts">
const props = defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const colors = [
  '#D97706', // amber
  '#DC2626', // red
  '#EA580C', // orange
  '#16A34A', // green
  '#2563EB', // blue
  '#7C3AED', // violet
  '#DB2777', // pink
  '#0D9488', // teal
]
</script>

<template>
  <div class="flex gap-2 flex-wrap">
    <button
      v-for="color in colors"
      :key="color"
      @click="emit('update:modelValue', color)"
      class="w-7 h-7 rounded-full transition-all duration-150 flex items-center justify-center"
      :style="{
        background: color,
        boxShadow: props.modelValue === color ? `0 0 0 2px var(--surface-raised), 0 0 0 4px ${color}` : 'none',
        transform: props.modelValue === color ? 'scale(1.1)' : 'scale(1)',
      }"
    >
      <svg
        v-if="props.modelValue === color"
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </button>
  </div>
</template>
