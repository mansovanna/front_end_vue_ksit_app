<!-- eslint-disable @typescript-eslint/no-explicit-any -->
<script setup lang="ts">
import { defineProps } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

interface MenuItem {
  title: string
  icon?: any
  path: string | null
  name?: string // optional route name
}

const props = defineProps<{ menus: MenuItem[] }>()
</script>

<template>
  <ul class="flex flex-col md:flex-row md:items-center gap-1 flex-1">
    <li v-for="(menu, index) in props.menus" :key="index" class="relative">
      <router-link :to="{ name: menu.path || 'home' }">
        <div
          class="flex items-center gap-2 px-4 py-2 rounded hover:bg-green-900 text-center max-md:text-left"
          :class="route.name === (menu.path || 'home') ? 'max-md:bg-green-800' : ''"
        >
          <component v-if="menu.icon" :is="menu.icon" />
          <span>{{ menu.title }} </span>
        </div>
      </router-link>
      <span
        class="bg-secondary absolute rounded-full -bottom-4 ease-in-out duration-200 shadow-2xl max-md:hidden"
        :class="route.name === (menu.path || 'home') ? 'w-full p-1' : ''"
      ></span>
    </li>
  </ul>
</template>
