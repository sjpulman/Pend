<script setup lang="ts">
const { activeList } = useLists()
const { activeTasks, completedTasks, createTask, toggleTask, updateTask, deleteTask } = useTasks()

const showCompleted = ref(false)
const editingTask = ref<any>(null)

async function handleCreateTask(data: { title: string; note?: string; dueDate?: string; priority?: string }) {
  if (!activeList.value) return
  await createTask(activeList.value.id, data)
}

async function handleEditSave(data: { title: string; note: string | null; dueDate: string | null; priority: string }) {
  if (!editingTask.value) return
  await updateTask(editingTask.value.id, data)
  editingTask.value = null
}
</script>

<template>
  <div class="flex-1 overflow-y-auto">
    <div class="max-w-2xl mx-auto px-6 py-6 space-y-4">
      <!-- Create form -->
      <TaskCreateForm @create="handleCreateTask" />

      <!-- Active tasks -->
      <div v-if="activeTasks.length > 0" class="space-y-1.5">
        <TransitionGroup name="slide-up">
          <TaskItem
            v-for="task in activeTasks"
            :key="task.id"
            v-bind="task"
            @toggle="toggleTask(task.id)"
            @edit="editingTask = task"
            @delete="deleteTask(task.id)"
          />
        </TransitionGroup>
      </div>

      <!-- Empty state -->
      <EmptyState
        v-if="activeTasks.length === 0 && completedTasks.length === 0"
        variant="no-tasks"
      />
      <EmptyState
        v-else-if="activeTasks.length === 0 && completedTasks.length > 0"
        variant="all-done"
      />

      <!-- Completed section -->
      <div v-if="completedTasks.length > 0" class="pt-2">
        <button
          @click="showCompleted = !showCompleted"
          class="flex items-center gap-2 text-sm font-medium px-1 py-1 transition-colors"
          style="color: var(--ink-muted)"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="transition-transform duration-200"
            :style="{ transform: showCompleted ? 'rotate(90deg)' : 'rotate(0)' }"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
          Completed ({{ completedTasks.length }})
        </button>

        <Transition name="slide-up">
          <div v-if="showCompleted" class="space-y-1.5 mt-2 opacity-75">
            <TaskItem
              v-for="task in completedTasks"
              :key="task.id"
              v-bind="task"
              @toggle="toggleTask(task.id)"
              @edit="editingTask = task"
              @delete="deleteTask(task.id)"
            />
          </div>
        </Transition>
      </div>
    </div>

    <TaskEditModal
      :open="!!editingTask"
      :task="editingTask"
      @close="editingTask = null"
      @save="handleEditSave"
    />
  </div>
</template>
