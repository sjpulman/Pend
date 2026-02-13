<script setup lang="ts">
const { activeList } = useLists()
const { activeTasks, completedTasks } = useTasks()
const { user, clear: logout } = useUserSession()

const totalTasks = computed(() => activeTasks.value.length + completedTasks.value.length)

const initials = computed(() => {
  if (!user.value?.name) return '?'
  return user.value.name
    .split(' ')
    .map((w: string) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
})

async function handleLogout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  await logout()
  await navigateTo('/login')
}
</script>

<template>
  <header
    class="flex items-center justify-between px-6 py-4 border-b"
    style="border-color: var(--border); background: var(--surface)"
  >
    <div v-if="activeList" class="flex items-center gap-3">
      <span class="text-xl">{{ activeList.icon }}</span>
      <div>
        <h1 class="text-lg font-semibold leading-tight">{{ activeList.title }}</h1>
        <p class="text-xs" style="color: var(--ink-muted)">
          {{ totalTasks }} {{ totalTasks === 1 ? 'task' : 'tasks' }}
        </p>
      </div>
    </div>
    <div v-else />

    <div class="flex items-center gap-3">
      <ThemeToggle />
      <div class="relative group">
        <button
          class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-150"
          :style="{ background: 'var(--accent-soft)', color: 'var(--accent)' }"
        >
          {{ initials }}
        </button>
        <div
          class="absolute right-0 top-full mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-30"
        >
          <div class="card p-1 mt-1" style="min-width: 140px; box-shadow: var(--shadow-overlay)">
            <div class="px-3 py-2 text-xs" style="color: var(--ink-muted)">
              {{ user?.email }}
            </div>
            <hr style="border-color: var(--border)" />
            <button
              @click="handleLogout"
              class="w-full text-left px-3 py-2 text-sm rounded-btn transition-colors"
              style="color: var(--ink-muted)"
              @mouseenter="($el as HTMLElement).style.background = 'var(--sidebar-hover)'"
              @mouseleave="($el as HTMLElement).style.background = 'transparent'"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
