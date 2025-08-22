<script setup lang="ts">
import AdminNavbar from '@/components/AdminNavbar.vue'
import AdminSidebar from '@/components/AdminSidebar.vue'
import { onMounted, onBeforeUnmount } from 'vue'
import { useSidebarStore } from '@/stores/sidebar'

const useStore = useSidebarStore()
const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  const dropSidebar = document.getElementById('dropSidebar')
  const btnSidebar = document.getElementById('btnSidebar')
  if (dropSidebar && btnSidebar && !dropSidebar.contains(target) && !btnSidebar.contains(target)) {
    //
    useStore.openSidebar()
  }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onBeforeUnmount(() => document.removeEventListener('click', handleClickOutside))
</script>

<template>
  <div class="w-full h-screen bg-slate-200 flex flex-col">
    <!-- Navbar -->
    <header class="fixed top-0 left-0 w-full z-40 shadow-2xs bg-green-900">
      <admin-navbar />
    </header>

    <div class="flex flex-1 pt-16 overflow-y-auto">
      <!-- Sidebar -->
      <aside
        class="w-56 max-md:w-full max-md:bg-black/40 fixed top-16 left-0 h-[calc(100vh-4rem)] max-md:h-screen max-md:top-0 z-50"
        :class="useStore.isOpen ? 'max-md:-left-full' : 'max-md:left-0'"
      >
        <admin-sidebar class="bg-white shadow-md w-full max-md:w-65" id="dropSidebar" />
      </aside>

      <!-- Main content -->
      <main class="flex-1 ml-56 p-3 overflow-y-auto max-md:ml-0">
        <slot />
      </main>
    </div>
  </div>
</template>
