import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Yutong Creative Site',
  description: 'A personal interest site built with VitePress',

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/about' },
      { text: 'Projects', link: '/projects' },
      { text: 'Interests', link: '/interests' },
      { text: 'Contact', link: '/contact' }
    ]
  }
})