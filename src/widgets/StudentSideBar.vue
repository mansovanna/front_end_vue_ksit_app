<script setup lang="ts">
import { Money, Time, User, Users } from '@/stores/icons'
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const pages = ref([
  {
    icon: User,
    title: 'My Profile',
    rotue: 'student-profile',
  },
  {
    icon: Time,
    title: 'History Request Leave',
    rotue: 'history-leave',
  },
  {
    icon: Money,
    title: 'History Payment',
    rotue: 'history-payment',
  },
  {
    icon: Users,
    title: 'History Stay',
    rotue: 'history-stay',
  },
])
</script>
<template>
  <div>
    <div v-for="(page, index) in pages" :key="index" class="w-full">
      <RouterLink :to="{ name: page.rotue }">
        <div
          class="flex justify-start items-center gap-1.5 p-3 hover:bg-slate-200 hover:text-blue-500 dark:hover:bg-slate-700 rounded-md text-nowrap"
          :class="route.name === page.rotue ? 'bg-blue-500 text-white' : ''"
        >
          <component :is="page.icon" />
          <span>{{ page.title ?? 'N/A' }}</span>
        </div>
      </RouterLink>
    </div>
  </div>

  <!--  -->
  <!-- <button
    class="flex flex-row justify-between items-center gap-2 p-3 text-red-400 active:bg-red-200 cursor-pointer hover:bg-red-100 rounded-md"
  >
    <div class="flex flex-row justify-start items-center gap-2">
      <component :is="Logout"></component>
      <span>Logout</span>
    </div>
    <component :is="Arror"></component>
  </button> -->
</template>
