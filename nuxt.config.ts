// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  runtimeConfig: {
    public: {
      siteUrl: '',
      ogImage: '',
      facebookAppId: ''
    }
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'id',
        class: 'scroll-smooth'
      },
      title: 'Taskify - Premium Task Management',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Platform manajemen tugas yang dirancang untuk tim visioner' },
        // Open Graph / Facebook
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://taskify-opensource.vercel.app/' },
        { property: 'og:title', content: 'Taskify - Premium Task Management' },
        { property: 'og:description', content: 'Platform manajemen tugas yang dirancang untuk tim visioner' },
        { property: 'og:image', content: 'https://taskify-opensource.vercel.app/favicon.ico' },
        { property: 'og:locale', content: 'id_ID' },
        // Twitter
        { property: 'twitter:card', content: 'summary_large_image' },
        { property: 'twitter:url', content: 'https://taskify-opensource.vercel.app/' },
        { property: 'twitter:title', content: 'Taskify - Premium Task Management' },
        { property: 'twitter:description', content: 'Platform manajemen tugas yang dirancang untuk tim visioner' },
        { property: 'twitter:image', content: 'https://taskify-opensource.vercel.app/favicon.ico' },
        // Facebook
        { property: 'fb:app_id', content: 'your-facebook-app-id' }
      ],
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: 'anonymous'
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Outfit:wght@400;500;600;700&display=swap'
        }
      ]
    }
  }
})
