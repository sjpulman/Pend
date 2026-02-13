interface Task {
  id: string
  listId: string
  title: string
  note: string | null
  completed: boolean
  completedAt: string | null
  dueDate: string | null
  priority: 'none' | 'low' | 'medium' | 'high'
  position: number
  createdAt: string
  updatedAt: string
}

export function useTasks() {
  const tasks = useState<Task[]>('tasks', () => [])
  const loading = useState('tasksLoading', () => false)

  const activeTasks = computed(() =>
    tasks.value.filter((t) => !t.completed).sort((a, b) => a.position - b.position)
  )

  const completedTasks = computed(() =>
    tasks.value.filter((t) => t.completed).sort((a, b) => {
      const aTime = a.completedAt ? new Date(a.completedAt).getTime() : 0
      const bTime = b.completedAt ? new Date(b.completedAt).getTime() : 0
      return bTime - aTime
    })
  )

  async function fetchTasks(listId: string) {
    loading.value = true
    try {
      tasks.value = await $fetch<Task[]>(`/api/lists/${listId}/tasks`)
      const { lists } = useLists()
      const idx = lists.value.findIndex((l) => l.id === listId)
      if (idx !== -1) {
        lists.value[idx] = { ...lists.value[idx], taskCount: tasks.value.length }
      }
    } finally {
      loading.value = false
    }
  }

  async function createTask(listId: string, data: { title: string; note?: string; dueDate?: string; priority?: string }) {
    const { updateTaskCount } = useLists()
    const task = await $fetch<Task>(`/api/lists/${listId}/tasks`, {
      method: 'POST',
      body: data,
    })
    tasks.value.push(task)
    updateTaskCount(listId, 1)
    return task
  }

  async function updateTask(id: string, data: Partial<Task>) {
    const updated = await $fetch<Task>(`/api/tasks/${id}`, {
      method: 'PUT',
      body: data,
    })
    const idx = tasks.value.findIndex((t) => t.id === id)
    if (idx !== -1) {
      tasks.value[idx] = updated
    }
    return updated
  }

  async function toggleTask(id: string) {
    const task = tasks.value.find((t) => t.id === id)
    if (!task) return
    return updateTask(id, { completed: !task.completed })
  }

  async function deleteTask(id: string) {
    const task = tasks.value.find((t) => t.id === id)
    await $fetch(`/api/tasks/${id}`, { method: 'DELETE' })
    tasks.value = tasks.value.filter((t) => t.id !== id)
    if (task) {
      const { updateTaskCount } = useLists()
      updateTaskCount(task.listId, -1)
    }
  }

  function clearTasks() {
    tasks.value = []
  }

  return {
    tasks,
    activeTasks,
    completedTasks,
    loading,
    fetchTasks,
    createTask,
    updateTask,
    toggleTask,
    deleteTask,
    clearTasks,
  }
}
