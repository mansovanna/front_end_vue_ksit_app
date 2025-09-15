<script setup lang="ts">
import { Arror, Dashboard, Menu } from '@/stores/icons'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
const isShow = ref(false)

const route = useRoute()

const apps = () => {
  isShow.value = !isShow.value
}
interface MenuItem {
  title: string
  path?: string
  name?: string
}

const props = defineProps<{
  title: string
  icon?: string | object
  items: MenuItem[]
}>()
</script>

<template>
  <div>
    <button
      @click="apps()"
      class="flex flex-row justify-between items-center gap-2 p-3 w-full rounded-md cursor-pointer dark:hover:bg-slate-600 hover:bg-slate-100"
      :class="isShow ? 'dark:bg-slate-800 bg-slate-200' : ''"
    >
      <div class="flex justify-start items-center gap-2">
        <component :is="icon ?? Dashboard"></component>
        <span>{{ props.title ?? 'N/A' }}</span>
      </div>
      <component
        :is="Arror"
        :class="isShow ? '-rotate-90' : 'rotate-90'"
        class="ease-in-out duration-200"
      ></component>
    </button>
    <div v-show="isShow" class="w-full relative flex pl-6 flex-row">
      <span class="border-l dark:border-slate-400 mb-[21px] border-slate-300"></span>
      <div class="w-full flex flex-col gap-1">
        <router-link v-for="(item, index) in items" :to="{ name: item.path }">
          <div
            class="hover:bg-slate-200 flex justify-stretch items-center dark:hover:bg-slate-800 w-full p-2.5 rounded-md pl-0 cursor-pointer"
            :class="[item.path == route.name ? 'bg-sky-400 text-white' : '']"
          >
            <!--  -->
            <div class="w-3 h-[0.5px] bg-slate-300 dark:bg-slate-400 rounded-2xl"></div>
            <span class="ml-3">{{ item.title ?? 'N/A' }} </span>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>
