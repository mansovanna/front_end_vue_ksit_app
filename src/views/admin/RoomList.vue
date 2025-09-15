<script setup lang="ts">
import { Arror, Block, Delete, Edit, Search, Users, View } from '@/stores/icons'
import { useRoute, useRouter } from 'vue-router'
import Loading from '@/widgets/Loading.vue'
import { onMounted } from 'vue'

//------------------
const route = useRoute()
const router = useRouter()

const viewFunction = (id: any) => {
  if (!id) {
    console.warn('Missing ID for navigation.')
    return
  }
  router.push({ name: 'room-assign', params: { id } })
}

onMounted(() => {
  //
})
</script>

<template>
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
      v-if="false"
      class="w-full overflow-x-auto text-nowrap border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <Loading />
    </div>
    <!-- <div
      v-else-if="staffStore.staff_list.length <= 0"
      class="w-full overflow-x-auto text-nowrap border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <p>Data Not Fount</p>
    </div> -->

    <div
      v-else
      class="w-full border overflow-clip border-slate-300 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <div class="w-full overflow-x-auto text-nowrap flex flex-col gap-2">
        <!--  -->
        <table class="min-w-full table-auto border-collapse text-left">
          <thead class="bg-violet-500 text-white dark:text-gray-200">
            <tr>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ID</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Building</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Gender</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                Room
              </th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                Students/Max Member
              </th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                Status
              </th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                Action
              </th>
            </tr>
          </thead>
          <tbody
            class="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 border-slate-200"
          >
            <!-- Table rows go here -->

            <tr v-for="(item, index) in 10" :key="index">
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">
                {{ index + 1 }}
              </td>
              <td
                class="capitalize px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy"
              >
                NT-C
              </td>

              <td
                class="capitalize px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy"
              >
                Male
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                {{ index + 1 }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                2/8
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                <span
                  class="px-2 py-1 rounded-full text-white font-Kantumruy text-xs capitalize"
                  :class="index + 1 >= 8 ? 'bg-red-500' : 'bg-green-500'"
                  >{{ index + 1 >= 8 ? 'full' : 'available' }}</span
                >
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                <div class="flex justify-center items-center gap-2">
                  <button
                    @click="viewFunction(index + 1)"
                    class="text-white bg-blue-500 hover:bg-blue-400 rounded-md p-0.5 cursor-pointer"
                    title="view assigned student"
                  >
                    <component :is="Users" class="size-5"></component>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- Block Pagination -->
      <div class="w-full p-3 pt-1 flex justify-end items-center gap-1 mt-2">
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
