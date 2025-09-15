<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { Add, Arror, Delete, Edit, Search, View } from '@/stores/icons'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import CreateAnnouncement from '@/components/CreateAnnouncement.vue'
import { useAnnouncementStore } from '@/stores/announcement'
import UpdateAnnouncement from '@/components/UpdateAnnouncement.vue'

const stores = useAnnouncementStore()
const route = useRoute()
const announcements = ref([
  {
    id: 1,
    title: 'Holiday Notice',
    body: 'Office will be closed on Monday.',
    image: 'https://via.placeholder.com/50',
    createdAt: '2025-08-25',
  },
  // more...
])

const view = (id: number) => {
  useRouter().push({ name: 'staff-view', params: { id: id } })
}

const announcement = ref({
  id: 1,
  title: 'string',
  body: 'string',
  image: 'string',
  createdAt: 'string',
})
</script>

<template>
  <!-- Block Items From -->
  <UpdateAnnouncement v-if="stores.isModuleUpdate" :announcement="announcement" />
  <CreateAnnouncement v-if="stores.isModuleCreate" />
  <!-- --------------- -->
  <div class="w-full flex flex-col gap-3 dark:text-white">
    <div
      class="w-full p-4 border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <div class="w-full flex justify-between items-center">
        <div class="flex flex-row justify-start items-center">
          <router-link :to="{ name: 'dashboard' }" class="text-slate-400">Dashbaord</router-link>
          <component :is="Arror" class="size-5"></component>
          <p class="capitalize">{{ route.name }}</p>
        </div>

        <!--  -->
        <button
          @click="stores.setModuleCeate"
          class="size-10 text-center flex justify-center items-center text-white bg-blue-500 rounded-full hover:bg-blue-600 cursor-pointer font-Kantumruy"
        >
          <component :is="Add" />
        </button>
      </div>
      <hr class="text-slate-300" />
      <div>
        <div class="relative">
          <input
            type="text"
            class="w-full p-3 pl-12 border border-slate-400 rounded-md focus:outline-blue-400 focus:ring-4 focus:ring-blue-200"
            placeholder="Search!..."
          />
          <div
            class="absolute top-0 left-0 bottom-0 p-3 flex justify-center items-center text-slate-500"
          >
            <component :is="Search"></component>
          </div>
        </div>
      </div>
    </div>

    <!-- ------------------------------------------- -->
    <div
      class="w-full overflow-x-auto text-nowrap border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <!--  -->
      <table class="min-w-full table-auto border-collapse text-left">
        <thead class="bg-sky-700 text-white dark:text-gray-200">
          <tr>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">លេខ</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ចំណងជើង</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ព័ត៌មាន</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">រូបភាព</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">បានបង្កើតនៅ</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">សកម្មភាព</th>
          </tr>
        </thead>
        <tbody class="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 border-slate-200">
          <tr v-for="(announcement, index) in announcements" :key="index">
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
              {{ index + 1 }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
              {{ announcement.title }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
              {{ announcement.body }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
              {{ announcement.image ?? 'គ្មាន' }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
              {{ announcement.createdAt ?? 'N/A' }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              <div class="flex justify-center items-center gap-2">
                <button
                  @click="view(index + 1)"
                  class="text-white bg-blue-500 hover:bg-blue-400 rounded-md p-1 cursor-pointer"
                  title="មើល"
                >
                  <component :is="View" class="size-6"></component>
                </button>
                <button
                  @click="stores.setModuleUpdate(true)"
                  class="text-white bg-blue-500 hover:bg-blue-400 rounded-md p-1 cursor-pointer"
                  title="មើល"
                >
                  <component :is="Edit" class="size-6"></component>
                </button>
                <button
                  class="text-white bg-red-500 hover:bg-red-400 rounded-md p-1 cursor-pointer"
                  title="បិទ"
                >
                  <component :is="Delete" class="size-6"></component>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="w-full p-3 pt-1 flex justify-end items-center gap-1">
        <!--  -->
        <button
          class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md rotate-180 cursor-pointer"
        >
          <component :is="Arror"></component>
        </button>

        <!--  -->

        <button
          v-for="page in [1, 2, 3]"
          :key="page"
          class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md cursor-pointer"
        >
          <span class="font-Kantumruy">{{ page }}</span>
        </button>

        <!-- Next -->
        <button
          class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md cursor-pointer"
        >
          <component :is="Arror"></component>
        </button>
      </div>
    </div>
  </div>
</template>
