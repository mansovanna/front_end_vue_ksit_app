// stores/theme.js
import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    theme:
      localStorage.theme ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    sidebar: false,
  }),

  getters: {
    isDark: (state) => state.theme === 'dark',
    isSideBar: (state) => state.sidebar,
  },

  actions: {
    setTheme(theme: string) {
      this.theme = theme
      localStorage.theme = theme
      document.documentElement.classList.toggle('dark', theme === 'dark')
    },
    toggleTheme() {
      this.setTheme(this.isDark ? 'light' : 'dark')
    },
    applyTheme() {
      document.documentElement.classList.toggle('dark', this.isDark)
    },

    toggleSideBar() {
      this.sidebar = !this.sidebar
    },
  },
})
