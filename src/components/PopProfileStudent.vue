<script setup lang="ts">
import { useAuths } from '@/stores/auth'
import { Arror, Logout, Setting, User } from '@/stores/icons'
import { useRouter } from 'vue-router'
const router = useRouter()
const authStore = useAuths()

// Logout function
const logout = () => {
  authStore.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div
    class="w-[300px] bg-white border border-slate-200 shadow-2xl rounded-lg overflow-clip absolute top-[130%] right-0"
  >
    <h1 class="p-2 px-4 text-slate-400">Jone Sovandara</h1>
    <hr class="w-full text-slate-200" />

    <!--  -->
    <div>
      <router-link
        to="#"
        class="flex justify-between items-center gap-2 w-full px-3 py-2 text-slate-400 hover:bg-slate-100 active:bg-slate-200"
      >
        <div class="w-full flex justify-start items-center gap-2">
          <component :is="User"></component>
          <span class="font-Kantumruy">Profile</span>
        </div>
        <component :is="Arror"></component>
      </router-link>
      <router-link
        to="#"
        class="flex justify-between items-center gap-2 w-full px-3 py-2 text-slate-400 hover:bg-slate-100 active:bg-slate-200"
      >
        <div class="w-full flex justify-start items-center gap-2">
          <component :is="Setting"></component>
          <span class="font-Kantumruy">Settings</span>
        </div>
        <component :is="Arror"></component>
      </router-link>
    </div>
    <hr class="w-full text-slate-200" />
    <button
      @click="logout"
      class="flex justify-between items-center gap-2 w-full px-3 py-2 text-red-400 hover:bg-slate-100 active:bg-slate-200"
    >
      <div class="w-full flex justify-start items-center gap-2">
        <component :is="Logout"></component>
        <span class="font-Kantumruy">Log Out</span>
      </div>
      <component :is="Arror"></component>
    </button>
  </div>
</template>
