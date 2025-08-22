// src/stores/sidebar.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSidebarStore = defineStore('sidebar', () => {
  // Sidebar open/close state
  const isOpen = ref(true)

  // Toggle sidebar
  const toggleSidebar = () => {
    isOpen.value = !isOpen.value
  }

  // Open sidebar
  const openSidebar = () => {
    isOpen.value = true
  }

  // Close sidebar
  const closeSidebar = () => {
    isOpen.value = false
  }

  return {
    isOpen,
    toggleSidebar,
    openSidebar,
    closeSidebar,
  }
})
