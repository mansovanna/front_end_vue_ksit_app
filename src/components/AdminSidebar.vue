<script setup lang="ts">
import {
  Arrow,
  Build,
  Close,
  Dashboard,
  Document,
  Payment,
  Report,
  Sleep,
  Users,
} from '@/stores/icon'

import { useRoute } from 'vue-router'
import { ref } from 'vue'
import { useSidebarStore } from '@/stores/sidebar'

const store = useSidebarStore()
const route = useRoute()

const pages = ref([
  {
    route: 'dashboard',
    title: 'Dashboard',
    icon: Dashboard,
  },
  {
    route: 'student',
    title: 'Student',
    icon: Users,
  },
  {
    route: 'leave-list',
    title: 'Leave List',
    icon: Document,
  },
  {
    route: 'stay-list',
    title: 'Stay List',
    icon: Sleep,
  },

  {
    route: 'payment-list',
    title: 'Payment List',
    icon: Payment,
  },
  {
    route: 'building-list',
    title: 'Building List',
    icon: Build,
  },
])

const menus = ref([
  {
    id: 'report',
    title: 'Report',
    icon: Report,
    isOpen: false, // default open
    children: [
      { name: 'Managers', path: '#' },
      { name: 'Database', path: '#' },
    ],
  },
  {
    id: 'mores',
    title: 'Mores',
    icon: Users,
    isOpen: false,
    children: [
      { name: 'Staff List', path: 'stff-list' },
      { name: 'Announcment List', path: 'announcment-list' },
      { name: 'Policy', path: 'policy' },
    ],
  },
])

const toggleMenu = (menuId: string) => {
  const menu = menus.value.find((m) => m.id === menuId)
  if (menu) menu.isOpen = !menu.isOpen
}
</script>

<template>
  <div class="flex flex-col h-full">
    <div
      class="p-4 text-xl font-bold border-b border-gray-300 max-md:flex hidden justify-between items-center"
    >
      <p>MENU</p>
      <button @click="store.toggleSidebar" class="bg-red-400 p-1 rounded text-white">
        <component :is="Close"></component>
      </button>
    </div>
    <!-- Top / Navigation -->
    <div class="flex-1 overflow-scroll sidebar-scrollbar">
      <nav class="p-2 pr-1 font-roboto space-y-1">
        <!-- space-y-2 -->

        <router-link
          v-for="(page, index) in pages"
          :key="index"
          :to="{ name: page.route }"
          class="block px-2 py-2 rounded hover:bg-gray-200"
          :class="route.name === page.route ? 'bg-gray-300' : ''"
        >
          <div class="flex justify-start w-full items-center gap-2">
            <component :is="page.icon"></component>
            <span>{{ page.title }}</span>
          </div>
        </router-link>
        <!--  -->

        <!--  -->
        <div v-for="menu in menus" :key="menu.id" class="w-full">
          <!-- Parent Menu -->
          <div
            @click="toggleMenu(menu.id)"
            class="hover:bg-slate-200 p-2 rounded-md w-full flex justify-between items-center cursor-pointer"
          >
            <div class="flex items-center gap-2 peer">
              <component :is="menu.icon" />
              <span>{{ menu.title }}</span>
            </div>
            <component
              :is="Arrow"
              class="transition-transform duration-200 ease-in-out"
              :class="{ 'rotate-90': menu.isOpen }"
            />
          </div>

          <!-- Child Items -->
          <div v-show="menu.isOpen" class="w-full mt-1 ease-in-out duration-200">
            <div class="flex pl-5">
              <span class="mb-5 w-[1px] bg-gray-300 z-20"></span>
              <div class="w-full">
                <router-link
                  v-for="child in menu.children"
                  :key="child.name"
                  :to="child.path"
                  class="block rounded hover:bg-gray-200"
                  :class="route.name === child.path ? 'bg-gray-300' : ''"
                >
                  <div class="flex justify-start items-center">
                    <span class="px-1.5 h-[1px] bg-slate-300"></span>
                    <span class="py-2 px-2">{{ child.name }}</span>
                  </div>
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!--  -->
      </nav>
    </div>

    <!-- Footer / Logout -->
    <!-- <div class="p-4 border-t border-gray-300 mt-auto">
      <button class="w-full bg-red-500 hover:bg-red-600 px-3 py-2 rounded">Logout</button>
    </div> -->
  </div>
</template>

<style scoped>
/* styles.css */
.scrollbar-fixed::-webkit-scrollbar {
  width: 5px;
}

.scrollbar-fixed::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.scrollbar-fixed::-webkit-scrollbar-thumb {
  background: #4b5563; /* gray-600 */
  border-radius: 9999px;
}

.scrollbar-fixed::-webkit-scrollbar-thumb:hover {
  background: #0164f0; /* gray-800 */
}
</style>
