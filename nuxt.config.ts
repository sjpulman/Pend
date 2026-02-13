export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/color-mode',
    'nuxt-auth-utils',
  ],
  css: ['~/assets/css/main.css'],
  tailwindcss: {
    cssPath: false,
  },
  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
  },
  runtimeConfig: {
    session: {
      maxAge: 60 * 60 * 24 * 7, // 1 week
    },
  },
  app: {
    head: {
      title: 'Pend',
      meta: [
        { name: 'description', content: 'A thoughtfully crafted to-do app' },
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },
})
