<script setup lang="ts">
definePageMeta({ layout: 'default' })

const { lists, activeListId, fetchLists } = useLists()
const { fetchTasks, clearTasks } = useTasks()

const sidebarOpen = ref(false)

await fetchLists()

watch(activeListId, async (id) => {
  if (id) {
    await fetchTasks(id)
  } else {
    clearTasks()
  }
}, { immediate: true })
</script>

<template>
  <div class="flex h-full w-full">
    <!-- Mobile sidebar overlay -->
    <Transition name="backdrop">
      <div
        v-if="sidebarOpen"
        class="fixed inset-0 z-30 lg:hidden"
        style="background: rgba(0, 0, 0, 0.3)"
        @click="sidebarOpen = false"
      />
    </Transition>

    <!-- Sidebar -->
    <div
      class="fixed inset-y-0 left-0 z-40 lg:static lg:z-auto transition-transform duration-300 lg:translate-x-0"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <AppSidebar @close-mobile="sidebarOpen = false" />
    </div>

    <!-- Main content -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Mobile menu button -->
      <div class="lg:hidden px-4 py-3 border-b" style="border-color: var(--border)">
        <button
          @click="sidebarOpen = true"
          class="btn-ghost"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

      <AppHeader />

      <TaskView v-if="activeListId" />
      <div v-else class="flex-1 flex items-center justify-center">
        <EmptyState variant="no-lists" />
      </div>
    </div>
  </div>
</template>
