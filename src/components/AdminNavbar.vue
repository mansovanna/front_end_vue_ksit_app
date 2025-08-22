<script setup lang="ts">
import { Arrow, Edit, Logo, Logout, Menu, Setting, User } from '@/stores/icon'
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useSidebarStore } from '@/stores/sidebar'
const useStore = useSidebarStore()
const dropProfile = ref(false)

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
    class="w-full h-16 flex justify-between items-center p-2 px-3 gap-3 relative font-kantumruy-pro"
  >
    <!-- Logo -->
    <div class="flex justify-start items-center gap-3 text-white font-black">
      <!-- Block Menu Button -->
      <button @click="useStore.toggleSidebar()" id="btnSidebar" class="max-md:block hidden">
        <component :is="Menu"></component>
      </button>
      <!-- image logo -->
      <img class="size-12 rounded-full object-center object-cover" :src="Logo" alt="" />
      <div class="font-medium text-xl">
        <h1>វិទ្យាស្ថានបច្ចេកវិទ្យាកំពង់ស្ពឹ</h1>
        <p class="text-xs">Kampong Spue Institute of Technology</p>
      </div>
    </div>

    <!-- Block Item menu  -->
    <div class="flex justify-end items-center group">
      <a href="#">
        <div
          id="profileAvatar"
          @click="toggleDropdown"
          class="p-1 rounded-md flex justify-end items-center gap-2 group-hover:bg-slate-300/15"
        >
          <img
            class="size-9 rounded-full object-cover object-center"
            src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"
            alt=""
          />
          <div class="font-roboto text-white max-md:hidden">
            <h4>Jon Sovanna</h4>
            <p class="text-xs text-slate-200">Role: Admin</p>
          </div>
        </div>
      </a>
    </div>

    <!-- Block Item  -->
    <!-- Dropdown -->
    <nav
      id="profileDropdown"
      v-show="dropProfile"
      class="w-58 bg-white absolute right-5 max-md:right-3 rounded-md shadow-2xl top-[110%] border border-slate-400 p-1 z-50"
    >
      <p class="p-2 text-slate-400">Jon Sovanna</p>
      <hr />
      <router-link
        :to="{ name: 'profile' }"
        class="flex justify-between items-center hover:bg-slate-200 p-2"
      >
        <div class="flex justify-start items-center gap-2">
          <component :is="User" class="size-6" />
          <span>Profile</span>
        </div>
        <component :is="Arrow" />
      </router-link>

      <router-link
        :to="{ name: 'edit-profile' }"
        class="flex justify-between items-center hover:bg-slate-200 p-2"
      >
        <div class="flex justify-start items-center gap-2">
          <component :is="Edit" class="size-6" />
          <span>Edit Profile</span>
        </div>
        <component :is="Arrow" />
      </router-link>

      <router-link
        :to="{ name: 'setting' }"
        class="flex justify-between items-center hover:bg-slate-200 p-2"
      >
        <div class="flex justify-start items-center gap-2">
          <component :is="Setting" class="size-6" />
          <span>Setting</span>
        </div>
        <component :is="Arrow" />
      </router-link>

      <hr />
      <router-link
        to="#"
        class="flex justify-between items-center hover:bg-slate-200 p-2 text-red-400"
      >
        <div class="flex justify-start items-center gap-2">
          <component :is="Logout" class="size-6" />
          <span>Logout</span>
        </div>
        <component :is="Arrow" />
      </router-link>
    </nav>
  </div>
</template>
