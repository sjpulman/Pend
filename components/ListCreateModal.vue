<script setup lang="ts">
const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{
  close: []
  create: [data: { title: string; color: string; icon: string }]
}>()

const title = ref('')
const color = ref('#D97706')
const icon = ref('📋')

const emojis = ['📋', '🏠', '💼', '🛒', '💡', '📚', '🎯', '❤️', '🏋️', '🎨', '🚀', '🌱', '🎵', '🍳', '🧹', '✈️']

function handleSubmit() {
  if (!title.value.trim()) return
  emit('create', { title: title.value.trim(), color: color.value, icon: icon.value })
  title.value = ''
  color.value = '#D97706'
  icon.value = '📋'
}

function handleClose() {
  title.value = ''
  color.value = '#D97706'
  icon.value = '📋'
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="backdrop">
      <div
        v-if="open"
        class="fixed inset-0 z-40"
        style="background: rgba(0, 0, 0, 0.3); backdrop-filter: blur(2px)"
        @click="handleClose"
      />
    </Transition>
    <Transition name="modal">
      <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="card p-6 w-full max-w-sm" style="box-shadow: var(--shadow-overlay)" @click.stop>
          <h3 class="text-lg font-semibold mb-4">New list</h3>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-1.5" style="color: var(--ink-muted)">Title</label>
              <input
                v-model="title"
                ref="titleInput"
                type="text"
                class="input-field"
                placeholder="e.g. Grocery shopping"
                autofocus
              />
            </div>

            <div>
              <label class="block text-sm font-medium mb-2" style="color: var(--ink-muted)">Color</label>
              <ColorPicker v-model="color" />
            </div>

            <div>
              <label class="block text-sm font-medium mb-2" style="color: var(--ink-muted)">Icon</label>
              <div class="flex gap-1.5 flex-wrap">
                <button
                  v-for="e in emojis"
                  :key="e"
                  type="button"
                  @click="icon = e"
                  class="w-8 h-8 rounded-btn flex items-center justify-center text-base transition-all duration-150"
                  :style="{
                    background: icon === e ? 'var(--accent-soft)' : 'transparent',
                    boxShadow: icon === e ? '0 0 0 2px var(--accent)' : 'none',
                  }"
                >
                  {{ e }}
                </button>
              </div>
            </div>

            <div class="flex gap-2 pt-2">
              <button type="button" @click="handleClose" class="btn-secondary flex-1">Cancel</button>
              <button type="submit" class="btn-primary flex-1" :disabled="!title.trim()">Create</button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
