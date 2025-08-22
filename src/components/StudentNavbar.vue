<script setup lang="ts">
import {
  Announcement,
  Arrow,
  Document,
  Edit,
  Home,
  Logout,
  Menu,
  Payment,
  Policy,
  Setting,
  User,
  Users,
} from '@/stores/icon'
import StudentNavMenu from './StudentNavMenu.vue'
import { onMounted, onBeforeUnmount, ref } from 'vue'

const menus = ref([
  {
    title: 'Home',
    icon: Home,
    path: 'home',
  },
  {
    title: 'Staff',
    icon: Users,
    path: 'student-staff',
  },
  {
    title: 'Policy',
    icon: Policy,
    path: 'student-policy',
  },
])

const dropProfile = ref(false)
const isOpen = ref(false)

const handle = () => {
  isOpen.value = !isOpen.value
}

// Toggle dropdown
const toggleDropdown = () => {
  dropProfile.value = !dropProfile.value
}

// Close dropdown on outside click
const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  const dropdown = document.getElementById('profileDropdown')
  const avatar = document.getElementById('profileAvatar')
  if (dropdown && avatar && !dropdown.contains(target) && !avatar.contains(target)) {
    dropProfile.value = false
  }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onBeforeUnmount(() => document.removeEventListener('click', handleClickOutside))
</script>

<template>
  <div
    class="flex flex-wrap justify-between items-center p-2 bg-green-700 text-white relative font-kantumruy-pro"
  >
    <div class="w-full flex justify-between items-center">
      <!-- Logo -->
      <div class="flex items-center gap-2">
        <!-- <button Menu -->
        <button class="hidden max-md:block" @click="handle">
          <component :is="Menu"></component>
        </button>
        <!-- End Menu -->
        <img
          class="w-12 h-12 rounded-full object-cover bg-white"
          src="https://upload.wikimedia.org/wikipedia/commons/3/33/Vanamo_Logo.png"
          alt="Logo"
        />
        <h3 class="font-bold text-2xl text-nowrap">Student School</h3>
      </div>

      <!-- Navigation & Profile -->
      <div class="flex gap-3 md:w-auto">
        <!-- Links -->
        <StudentNavMenu :menus="menus" class="max-md:hidden" />
        <!-- Profile -->
        <div
          class="flex items-center gap-2 px-2 py-1 hover:bg-white/20 rounded cursor-pointer"
          @click="toggleDropdown"
          id="profileAvatar"
        >
          <img
            class="w-10 h-10 rounded-full object-cover"
            src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"
            alt="Profile"
          />
          <span class="font-semibold text-gray-200 max-md:hidden">Sovandara</span>
        </div>
      </div>
    </div>

    <!-- Profile Menu -->
    <nav
      id="profileDropdown"
      v-show="dropProfile"
      class="w-50 bg-white rounded-md border border-slate-400 text-black absolute top-[105%] right-2 shadow-2xl p-1 space-y-1"
    >
      <h1 class="p-1 text-slate-400">Sovandara</h1>
      <hr class="text-slate-300" />
      <!-- Spacer -->
      <router-link
        :to="{ name: 'student-profile' }"
        class="flex justify-between px-2 py-1 hover:bg-slate-100 hover:text-secondary text-slate-400"
      >
        <div class="flex justify-start gap-1 items-center">
          <component :is="User" class="text-secondary"></component>
          <span>Profile</span>
        </div>
        <component :is="Arrow"></component>
      </router-link>

      <router-link
        :to="{ name: 'student-edit-profile' }"
        class="flex justify-between px-2 py-1 hover:bg-slate-100 hover:text-secondary text-slate-400"
      >
        <div class="flex justify-start gap-1 items-center">
          <component :is="Edit" class="text-secondary"></component>
          <span>Edit Profile</span>
        </div>
        <component :is="Arrow"></component>
      </router-link>

      <router-link
        :to="{ name: 'history-payment' }"
        class="flex justify-between px-2 py-1 hover:bg-slate-100 hover:text-secondary text-slate-400"
      >
        <div class="flex justify-start gap-1 items-center">
          <component :is="Payment" class="text-secondary"></component>
          <span>History Payment</span>
        </div>
        <component :is="Arrow"></component>
      </router-link>

      <router-link
        :to="{ name: 'history-leave' }"
        class="flex justify-between px-2 py-1 hover:bg-slate-100 hover:text-secondary text-slate-400"
      >
        <div class="flex justify-start gap-1 items-center">
          <component :is="Document" class="text-secondary"></component>
          <span>History Leave</span>
        </div>
        <component :is="Arrow"></component>
      </router-link>

      <router-link
        :to="{ name: 'student-announcement' }"
        class="flex justify-between px-2 py-1 hover:bg-slate-100 hover:text-secondary text-slate-400"
      >
        <div class="flex justify-start gap-1 items-center">
          <component :is="Announcement" class="text-secondary"></component>
          <span>Announcement</span>
        </div>
        <component :is="Arrow"></component>
      </router-link>

      <router-link
        :to="{ name: 'student-setting' }"
        class="flex justify-between px-2 py-1 hover:bg-slate-100 hover:text-secondary text-slate-400"
      >
        <div class="flex justify-start gap-1 items-center">
          <component :is="Setting" class="text-secondary"></component>
          <span>Setting</span>
        </div>
        <component :is="Arrow"></component>
      </router-link>

      <hr class="text-slate-300" />
      <router-link
        to="#"
        class="flex justify-between px-2 py-1 hover:bg-slate-100 hover:text-red-400 text-red-300"
      >
        <div class="flex justify-start gap-1 items-center">
          <component :is="Logout"></component>
          <span>Logout</span>
        </div>
        <component :is="Arrow"></component>
      </router-link>
    </nav>

    <!-- Links -->
    <StudentNavMenu v-if="isOpen" :menus="menus" class="max-md:flex text-left hidden mt-3 w-full" />
  </div>
</template>
