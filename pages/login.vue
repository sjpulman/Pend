<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const { fetch: refreshSession } = useUserSession()

async function handleSubmit() {
  error.value = ''
  loading.value = true

  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email: email.value, password: password.value },
    })
    await refreshSession()
    await navigateTo('/')
  } catch (e: any) {
    error.value = e.data?.message || 'Something went wrong'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <h2 class="text-xl font-semibold text-center">Welcome back</h2>

    <Transition name="fade">
      <div
        v-if="error"
        class="px-3 py-2 rounded-btn text-sm"
        style="background: rgba(220, 38, 38, 0.08); color: var(--priority-high)"
      >
        {{ error }}
      </div>
    </Transition>

    <div>
      <label class="block text-sm font-medium mb-1.5" style="color: var(--ink-muted)">Email</label>
      <input
        v-model="email"
        type="email"
        required
        autocomplete="email"
        class="input-field"
        placeholder="you@example.com"
      />
    </div>

    <div>
      <label class="block text-sm font-medium mb-1.5" style="color: var(--ink-muted)">Password</label>
      <input
        v-model="password"
        type="password"
        required
        autocomplete="current-password"
        class="input-field"
        placeholder="••••••••"
      />
    </div>

    <button type="submit" class="btn-primary w-full" :disabled="loading">
      <span v-if="loading" class="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
      {{ loading ? 'Signing in...' : 'Sign in' }}
    </button>

    <p class="text-center text-sm" style="color: var(--ink-muted)">
      Don't have an account?
      <NuxtLink to="/register" class="font-medium" style="color: var(--accent)">Create one</NuxtLink>
    </p>
  </form>
</template>
