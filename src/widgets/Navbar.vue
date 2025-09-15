<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { useThemeStore } from '../stores/darkMode'
import PopProfileUser from '@/components/PopProfileUser.vue'
import { Menu, Moon, Sun, User } from '../stores/icons'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const themeStore = useThemeStore()

const isOpen = ref(false)
const profileMenu = ref<HTMLElement | null>(null) // ✅ កំណត់ type

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

// Close on outside click
const handleClickOutside = (e: MouseEvent) => {
  if (profileMenu.value && !profileMenu.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <nav
    class="w-full h-18 bg-white dark:bg-dark/65 dark:text-white border-b border-slate-200 dark:border-slate-800 sticky top-0 right-0 z-40 p-3 flex justify-between items-center"
  >
    <!-- Sidebar toggle -->
    <div>
      <button
        @click="themeStore.toggleSideBar"
        class="cursor-pointer p-1.5 hover:bg-slate-200 rounded-full hidden max-md:block"
      >
        <component :is="Menu" />
      </button>
    </div>

    <!-- Right side -->
    <div class="flex flex-row justify-end items-center gap-3">
      <!-- Theme toggle -->
      <button
        @click="themeStore.toggleTheme()"
        type="button"
        class="relative bg-slate-50 dark:bg-slate-600 cursor-pointer size-10 flex justify-center items-center rounded-full overflow-hidden"
      >
        <div
          :class="themeStore.isDark ? 'left-0' : 'left-15'"
          class="absolute top-0 bottom-0 right-0 flex justify-center items-center transform-3d ease-in-out duration-300"
        >
          <component :is="Moon" class="text-amber-300" />
        </div>

        <div
          :class="themeStore.isDark ? '-left-20' : 'left-0'"
          class="absolute top-0 bottom-0 right-0 flex justify-center items-center transform-3d ease-in-out duration-300"
        >
          <component :is="Sun" class="text-amber-300" />
        </div>
      </button>

      <!-- Profile -->
      <div class="relative" ref="profileMenu">
        <div
          @click="toggleMenu"
          class="flex flex-row justify-end items-center gap-2 p-1 rounded-md hover:bg-slate-100 hover:dark:bg-slate-600 cursor-pointer"
        >
          <div
            class="p-2 rounded-full bg-slate-200 dark:bg-slate-600 group-hover:ring-2 group-hover:ring-white cursor-pointer"
          >
            <component :is="User" />
          </div>
          <div>
            <h2 class="font-medium">Jon Dara</h2>
            <p class="text-xs text-slate-400">Admin</p>
          </div>
        </div>

        <!-- Popup -->
        <transition name="fade">
          <PopProfileUser
            v-if="isOpen"
            class="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-700 rounded-xl shadow-lg z-50"
          />
        </transition>
      </div>
    </div>
  </nav>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
