<template>
  <div class="min-h-screen flex items-center justify-center px-4" style="background: var(--surface)">
    <div class="w-full max-w-sm">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold tracking-tight" style="color: var(--accent)">Pend</h1>
        <p class="mt-2 text-sm" style="color: var(--ink-muted)">Your tasks, thoughtfully organized</p>
      </div>
      <div class="card p-6">
        <slot />
      </div>
    </div>
  </div>
</template>
