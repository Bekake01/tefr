// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: {
    enabled: true,
    timeline: {
      enabled: true,
    },
  },
  ssr: false,
  modules: ['@nuxt/ui'],
  css: ['@/assets/main.css'],
  devServer: {
    host: '0.0.0.0',
    port: 4100
  },
  app: {
    head: {
      title: "Qurbonov School",
      link: [
        { rel: 'icon', type: 'image/png', href: '/image.png' } // favicon can stay relative
      ],
      meta: [
        // General SEO
        { name: 'description', content: 'Qurbonov School - The best learning center for students' },
        { name: 'keywords', content: 'education, school, learning, students, courses' },
        { name: 'author', content: 'Qurbonov School' },

        // Open Graph (Facebook, LinkedIn, etc.)
        { property: 'og:title', content: 'Qurbonov School' },
        { property: 'og:description', content: 'Join Qurbonov School to enhance your skills and knowledge.' },
        { property: 'og:image', content: 'https://teach.qurbonovschool.uz/image.png' },
        { property: 'og:url', content: 'https://teach.qurbonovschool.uz' },
        { property: 'og:type', content: 'website' },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Qurbonov School' },
        { name: 'twitter:description', content: 'Join Qurbonov School to enhance your skills and knowledge.' },
        { name: 'twitter:image', content: 'https://teach.qurbonovschool.uz/image.png' },
        { name: 'twitter:site', content: '@YourTwitterHandle' }
      ]
    }
  }

})