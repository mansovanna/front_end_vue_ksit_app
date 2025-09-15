<script setup lang="ts">
import { useThemeStore } from '@/stores/darkMode'
import Navbar from '@/widgets/Navbar.vue'
import Sidebar from '@/widgets/Sidebar.vue'

// Store instance
const themeStore = useThemeStore()
</script>

<template>
  <div class="w-full h-screen bg-slate-50 flex dark:bg-black font-asap">
    <!-- Overlay background on small screens -->
    <aside
      @click="themeStore.toggleSideBar"
      :class="themeStore.isSideBar ? '' : 'max-md:hidden'"
      class="w-auto max-md:w-full max-md:fixed h-screen top-0 bg-dark/30 z-50"
    >
      <Sidebar
        @click.stop
        :class="themeStore.isSideBar ? 'left-0' : '-left-full'"
        class="ease-in-out transform duration-500 max-md:fixed z-50"
      />
    </aside>

    <div class="w-[calc(100%-15%)] max-md:w-full h-screen relative overflow-y-auto">
      <Navbar />

      <div class="w-full p-3">
        <router-view />
      </div>
    </div>
  </div>
</template>
