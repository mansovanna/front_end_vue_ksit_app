<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
// import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useAuths } from '@/stores/auth'
import { useThemeStore } from '@/stores/darkMode'
import { Home, Moon, Sun, User } from '@/stores/icons'
// import { onBeforeMount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const authStore = useAuths()
const themeMode = useThemeStore()
const route = useRoute()

// // Profile popup
// const isOpen = ref(false)
// const profileMenu = ref(null)

// const toggleMenu = () => {
//   isOpen.value = !isOpen.value
// }

// // Close on outside click
// const handleClickOutside = (e) => {
//   if (profileMenu.value && !profileMenu.value.contains(e.target)) {
//     isOpen.value = false
//   }
// }

// onMounted(() => {
//   document.addEventListener('click', handleClickOutside)
// })
// onBeforeMount(() => {
//   document.removeEventListener('click', handleClickOutside)
// })
//
</script>

<template>
  <header>
    <div
      class="w-full bg-green-700 text-white flex justify-between items-center gap-3 max-md:gap-0 max-lg:flex-col shadow"
    >
      <div class="flex flex-row justify-start items-center gap-2 p-4">
        <img
          class="size-15 rounded-full object-center object-cover"
          src="https://i.pinimg.com/736x/f8/a3/6d/f8a36de29089f1e66c503638c4ae0337.jpg"
          alt=""
        />
        <div class="text-nowrap">
          <h1 class="font-Kantumruy font-black text-2xl max-md:text-base">
            អន្តេវាសិកដ្ឋាន នៃវិទ្យាស្ថានបច្ចេកវិទ្យាកំពង់ស្ពឺ
            <!-- ប្រព័ន្ធគ្រប់គ្រងបច្ចេកវិទ្យាឌីជីថល -->
          </h1>
          <p class="font-bold">
            Dorm of Kampong Spue of Teachnology
            <!-- System Management Gi -->
          </p>
        </div>
      </div>
      <!--  -->
      <div class="w-full flex flex-col items-end">
        <div class="w-full p-4 max-lg:p-0 max-lg:hidden max-md:p-0"></div>
        <div
          class="w-full max-md:max-w-full bg-warning pt-2 [clip-path:polygon(100%_5%,100%_100%,0_100%,6%_5%)] max-lg:[clip-path:none]"
        >
          <div
            class="w-full max-md:max-w-full px-4 py-2 max-md:p-2 max-md:overflow-x-auto bg-white dark:bg-slate-900 dark:border-b dark:border-slate-700 [clip-path:polygon(100%_5%,100%_100%,0_100%,6%_5%)] max-lg:[clip-path:none] max-md:text-xs whitespace-nowrap"
          >
            <div
              class="max-lg:w-full max-md:inline-flex flex items-center gap-3 max-lg:justify-between"
            >
              <div
                class="w-full flex justify-end max-lg:justify-between items-center gap-3 max-md:gap-2"
              >
                <div class="flex justify-end items-center gap-3 font-Kantumruy font-medium">
                  <router-link :to="{ name: 'student-home' }">
                    <div
                      class="px-5 py-2 flex justify-center items-center gap-1 rounded-full"
                      :class="
                        route.name === 'student-home'
                          ? ' text-white bg-green-700'
                          : 'text-green-600 bg-green-600/15'
                      "
                    >
                      <!--  -->
                      <component :is="Home" class="max-md:size-4"></component>
                      <span>ទំព័រដើម</span>
                    </div>
                  </router-link>
                  <router-link :to="{ name: 'student-policy' }">
                    <div
                      class="px-5 py-2 flex justify-center items-center gap-1 rounded-full"
                      :class="
                        route.name === 'student-policy'
                          ? ' text-white bg-green-700'
                          : 'text-green-600 bg-green-600/15'
                      "
                    >
                      <!--  -->
                      <!-- <component :is="Home"></component> -->
                      <span>បទបញ្ជាផ្ទៃក្នុង</span>
                    </div>
                  </router-link>
                </div>
              </div>
              <!--  -->
              <router-link :to="{ name: 'student-register' }">
                <div
                  class="px-5 py-2 text-white cursor-pointer flex justify-center items-end gap-1 rounded-full shadow-xl hover:bg-blue-500 bg-blue-600"
                >
                  <!--  -->
                  <!-- <component :is="Home"></component> -->
                  <span>ចុះឈ្មោះ</span>
                </div>
              </router-link>
              <!--  -->
              <router-link v-if="!authStore.token" :to="{ name: 'login' }">
                <button
                  class="px-5 py-2 shadow-xl bg-orange-400 rounded-full cursor-pointer hover:bg-orange-500 active:bg-orange-400 font-Kantumruy"
                >
                  ចូលគណនី
                </button>
              </router-link>
              <!-- dark mode -->
              <div>
                <button
                  @click="themeMode.toggleTheme()"
                  class="text-orange-400 border w-10 h-10 max-md:w-8 max-md:h-8 overflow-hidden rounded-full text-center flex justify-center items-center cursor-pointer hover:bg-amber-500/10 relative"
                >
                  <!-- Moon -->
                  <div
                    class="absolute top-0 right-0 bottom-0 left-0 flex justify-center items-center transform transition-transform duration-300"
                    :class="themeMode.isDark ? 'translate-x-0' : 'translate-x-10 opacity-0'"
                  >
                    <component :is="Moon"></component>
                  </div>

                  <!-- Sun -->
                  <div
                    class="absolute top-0 right-0 bottom-0 left-0 flex justify-center items-center transform transition-transform duration-300"
                    :class="themeMode.isDark ? '-translate-x-10 opacity-0' : 'translate-x-0'"
                  >
                    <component :is="Sun"></component>
                  </div>
                </button>
              </div>

              <!-- ------------------------------------- -->
              <!-- Profile  -->
              <router-link
                :to="{ name: 'student-profile' }"
                class="relative z-50"
                ref="profileMenu"
                v-if="authStore.token"
              >
                <div
                  class="flex flex-row justify-end items-center p-0.5 rounded-md hover:bg-slate-200 hover:dark:bg-slate-600 cursor-pointer group"
                >
                  <!--  -->
                  <div
                    class="p-2 rounded-full -leading-[8] bg-slate-400 dark:bg-slate-600 group-hover:ring-2 group-hover:ring-white cursor-pointer"
                  >
                    <component :is="User" class="size-4.5"></component>
                  </div>
                  <!-- <div>
                  <h2 class="font-medium">Jon Dara</h2>
                  <p class="text-xs text-slate-400">Admin</p>
                </div> -->

                  <!--  -->
                </div>
              </router-link>
              <!-- ------------------------------------------ -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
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
.parent-container {
  /* clip-path: polygon(...);  <-- remove this */
  overflow: visible; /* ensure children can overflow */
}
</style>
