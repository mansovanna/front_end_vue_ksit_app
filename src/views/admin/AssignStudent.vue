<script setup lang="ts">
import { Arror, Block, Check, Delete, Edit, Search, Users, View } from '@/stores/icons'
import { useRoute, useRouter } from 'vue-router'
import Loading from '@/widgets/Loading.vue'
import { onMounted } from 'vue'

import AssignedTable from '@/components/AssignedTable.vue'
import UnassignedTable from '@/components/UnassignedTable.vue'

//------------------
const route = useRoute()
const router = useRouter()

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
          <router-link :to="{ name: 'room-list' }" class="text-slate-400">Room List</router-link>
          <component :is="Arror" class="size-5"></component>
          <p class="capitalize">{{ route.name }}</p>
        </div>
      </div>
      <hr class="text-slate-300" />
      <div>
        <p class="flex flex-row gap-2 text-left">
          Assigned - Building: NT-C | Room: 1 | Member: 8/8 |
          <span
            class="px-3 py-1 capitalize font-medium font-Kantumruy text-center bg-red-500 rounded-full text-xs text-white"
            >full</span
          >
        </p>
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

    <AssignedTable v-else />

    <!-- Block Student is not Assign -->
    <div
      class="w-full p-4 border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <div class="w-full flex justify-between items-center">
        <div class="flex flex-row justify-start items-center">
          <p>Stundents UnAssigned</p>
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

    <!-- Table UpAssigned Student -->
    <UnassignedTable />
  </div>
</template>
