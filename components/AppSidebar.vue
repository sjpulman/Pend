<script setup lang="ts">
const { lists, activeListId, selectList, createList, deleteList } = useLists()

const showCreateModal = ref(false)

const emit = defineEmits<{
  closeMobile: []
}>()

async function handleCreate(data: { title: string; color: string; icon: string }) {
  await createList(data)
  showCreateModal.value = false
  emit('closeMobile')
}

async function handleDelete(id: string) {
  if (!confirm('Delete this list and all its tasks?')) return
  await deleteList(id)
}
</script>

<template>
  <aside
    class="flex flex-col h-full border-r"
    style="width: 280px; background: var(--sidebar-bg); border-color: var(--border)"
  >
    <!-- Logo -->
    <div class="px-5 py-5 flex items-center justify-between">
      <h1 class="text-xl font-bold tracking-tight" style="color: var(--accent)">Pend</h1>
    </div>

    <!-- Lists -->
    <nav class="flex-1 overflow-y-auto px-3 pb-3">
      <p class="text-xs font-semibold uppercase tracking-wider px-3 mb-2" style="color: var(--ink-faint)">
        Lists
      </p>
      <div class="space-y-0.5">
        <ListItem
          v-for="list in lists"
          :key="list.id"
          :id="list.id"
          :title="list.title"
          :color="list.color"
          :icon="list.icon"
          :task-count="list.taskCount"
          :active="list.id === activeListId"
          @select="selectList(list.id); emit('closeMobile')"
          @delete="handleDelete(list.id)"
        />
      </div>

      <EmptyState v-if="lists.length === 0" variant="no-lists" />
    </nav>

    <!-- New List button -->
    <div class="px-3 pb-4">
      <button
        @click="showCreateModal = true"
        class="btn-secondary w-full gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        New list
      </button>
    </div>

    <ListCreateModal
      :open="showCreateModal"
      @close="showCreateModal = false"
      @create="handleCreate"
    />
  </aside>
</template>
