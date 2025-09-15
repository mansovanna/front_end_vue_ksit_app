<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { AddUser, Management, Money, Moon, Report, Users } from '@/stores/icons'
import { useRoute } from 'vue-router'

//
import SamllBoxListMenu from '@/components/SamllBoxListMenu.vue'
import { ref } from 'vue'
const route = useRoute()

const managements = ref([
  {
    id: 1,
    title: 'Staff List',
    path: 'staff-list',
  },
  {
    id: 2,
    title: 'Announcement',
    path: 'announcement-list',
  },
  {
    id: 3,
    title: 'Building List',
    path: 'building-list',
  },
  {
    id: 4,
    title: 'Rooms List',
    path: 'room-list',
  },
])

const reports = ref([
  {
    id: 1,
    title: 'Students',
    path: 'staff-list',
  },

  {
    id: 3,
    title: 'Leave Student',
    path: 'building-list',
  },
  {
    id: 4,
    title: 'Paymented',
    path: 'report-paymenteds',
  },
])
</script>

<template>
  <nav
    id="scroll-bar-group"
    class="flex flex-col justify-start w-64 h-screen bg-white dark:bg-dark dark:text-white border-r border-slate-200"
  >
    <div class="w-full h-18 border-b border-slate-200 p-3 flex justify-start items-center gap-2">
      <img
        class="size-12 bg-slate-400 rounded-full object-cover object-center"
        src="https://t4.ftcdn.net/jpg/04/91/76/63/360_F_491766301_yF6pxwvJnyY4I43PlU6zPEPoY5ZjJLEL.jpg"
        alt=""
      />
      <div>
        <h1 class="font-semibold text-lg">MS-Domatery</h1>
        <p class="text-xs text-slate-400">Management System Dorm</p>
      </div>
    </div>
    <div class="w-full flex-1 p-2 pr-1 flex-col overflow-y-scroll set-scrollbar">
      <div class="flex flex-col gap-2">
        <router-link :to="{ name: 'dashboard' }">
          <div
            class="flex justify-start items-center gap-1 w-full p-3 rounded-md"
            :class="route.name === 'dashboard' ? 'bg-cyan-500 text-white' : ''"
          >
            <component :is="Moon"></component>
            <span>Dashboard</span>
          </div>
        </router-link>

        <!--  -->
        <router-link :to="{ name: 'leave-request' }">
          <div
            class="flex justify-start items-center gap-1 w-full p-3 rounded-md"
            :class="route.name === 'leave-request' ? 'bg-cyan-500 text-white' : ''"
          >
            <component :is="Report"></component>
            <span>Leave Request</span>
          </div>
        </router-link>

        <!--  -->
        <router-link :to="{ name: 'student-request-stays' }">
          <div
            class="flex justify-start items-center gap-1 w-full p-3 rounded-md"
            :class="route.name === 'student-request-stays' ? 'bg-cyan-500 text-white' : ''"
          >
            <component :is="AddUser"></component>
            <span> Student New</span>
          </div>
        </router-link>

        <!--  -->
        <router-link :to="{ name: 'student-lists' }">
          <div
            class="flex justify-start items-center gap-1 w-full p-3 rounded-md"
            :class="route.name === 'student-lists' ? 'bg-cyan-500 text-white' : ''"
          >
            <component :is="Users"></component>
            <span>Student List</span>
          </div>
        </router-link>

        <!--  -->
        <SamllBoxListMenu :items="managements" :title="'Management'" :icon="Management" />

        <router-link :to="{ name: 'payment-list' }">
          <div
            class="flex justify-start items-center gap-1 w-full p-3 rounded-md"
            :class="route.name === 'payment-list' ? 'bg-cyan-500 text-white' : ''"
          >
            <component :is="Money"></component>
            <span>Payment List</span>
          </div>
        </router-link>
        <p>Extracs</p>
        <SamllBoxListMenu :items="reports" :title="'Report'" :icon="Report" />
      </div>
    </div>
  </nav>
</template>
