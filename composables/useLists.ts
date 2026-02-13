interface List {
  id: string
  title: string
  color: string
  icon: string
  position: number
  taskCount: number
  createdAt: string
  updatedAt: string
}

export function useLists() {
  const lists = useState<List[]>('lists', () => [])
  const activeListId = useState<string | null>('activeListId', () => null)
  const loading = useState('listsLoading', () => false)

  const activeList = computed(() =>
    lists.value.find((l) => l.id === activeListId.value) ?? null
  )

  async function fetchLists() {
    loading.value = true
    try {
      lists.value = await $fetch<List[]>('/api/lists')
      if (!activeListId.value && lists.value.length > 0) {
        activeListId.value = lists.value[0].id
      }
      if (activeListId.value && !lists.value.find((l) => l.id === activeListId.value)) {
        activeListId.value = lists.value[0]?.id ?? null
      }
    } finally {
      loading.value = false
    }
  }

  async function createList(data: { title: string; color: string; icon: string }) {
    const list = await $fetch<List>('/api/lists', {
      method: 'POST',
      body: data,
    })
    lists.value.push({ ...list, taskCount: 0 })
    activeListId.value = list.id
    return list
  }

  async function updateList(id: string, data: Partial<{ title: string; color: string; icon: string }>) {
    const updated = await $fetch<List>(`/api/lists/${id}`, {
      method: 'PUT',
      body: data,
    })
    const idx = lists.value.findIndex((l) => l.id === id)
    if (idx !== -1) {
      lists.value[idx] = { ...lists.value[idx], ...updated }
    }
    return updated
  }

  async function deleteList(id: string) {
    await $fetch(`/api/lists/${id}`, { method: 'DELETE' })
    lists.value = lists.value.filter((l) => l.id !== id)
    if (activeListId.value === id) {
      activeListId.value = lists.value[0]?.id ?? null
    }
  }

  function selectList(id: string) {
    activeListId.value = id
  }

  function updateTaskCount(listId: string, delta: number) {
    const idx = lists.value.findIndex((l) => l.id === listId)
    if (idx !== -1) {
      lists.value[idx] = { ...lists.value[idx], taskCount: lists.value[idx].taskCount + delta }
    }
  }

  return {
    lists,
    activeList,
    activeListId,
    loading,
    fetchLists,
    createList,
    updateList,
    deleteList,
    selectList,
    updateTaskCount,
  }
}
