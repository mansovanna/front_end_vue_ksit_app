<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import AdminLayout from '@/layouts/AdminLayout.vue'
import { Arrow } from '@/stores/icon'
import SmallBox from '@/components/SmallBox.vue'
import DashTableRequestLeave from '@/components/DashTableRequestLeave.vue'
import DashRequestStay from '@/components/DashRequestStay.vue'

import Loading from '@/components/Loading.vue'

// server
// <!-- eslint-disable vue/multi-word-component-names -->
import { leaves } from '../../servers/database.js'
</script>

<template>
  <AdminLayout>
    <div class="w-full space-y-3 font-kantumruy-pro">
      <div
        class="w-full p-4 bg-white rounded-md font-kantumruy-pro border border-slate-400 space-y-1"
      >
        <div class="flex justify-start items-center text-[16px]">
          <!--  -->
          <p class="text-slate-400">Dashboard</p>
          <component :is="Arrow" class="size-4"></component>
          <span>Overview</span>
        </div>
        <h1 class="text-xl font-bold">Dashboard</h1>
        <hr class="mt-3 pb-1" />

        <p>Overview Data</p>

        <div class="flex flex-col space-y-4">
          <div class="grid grid-cols-3 gap-4 max-md:grid-cols-1 max-lg:grid-cols-2">
            <SmallBox :title="`និស្សិតស្នាក់នៅ`" :value="`100`" />
            <SmallBox :title="`និស្សិតស្នើសុំស្នាក់នៅ`" :value="`47`" />
            <SmallBox :title="`និស្សិតស្នើសុំច្បាប់`" :value="`51`" />
          </div>
          <div class="grid grid-cols-4 gap-4 max-md:grid-cols-1 max-lg:grid-cols-2">
            <SmallBox :title="`និស្សិតមិនទាន់បង់ប្រាក់`" :value="`213`" />
            <SmallBox :title="`និស្សិតកំពុងបង់ប្រាក់`" :value="`20`" />
            <SmallBox :title="`Total Major`" :value="`9`" />
            <SmallBox :title="`Total Department`" :value="`8`" />
          </div>
        </div>

        <!-- Block Table -->
      </div>
      <div class="w-full flex flex-wrap lg:flex-nowrap gap-3 whitespace-nowrap items-start pr-3">
        <!-- Left: Student Stay Requests -->
        <div
          class="flex-shrink-0 w-full lg:w-[60%] bg-white overflow-x-auto rounded-md border border-slate-400"
        >
          <h1 class="text-xl font-medium w-full bg-secondary p-2 px-3 text-white">
            ការស្នើរសុំស្នាក់នៅ
          </h1>

          <DashRequestStay />
        </div>

        <!-- Right: Leave Requests -->
        <div
          class="flex-shrink-0 w-full lg:w-[40%] bg-white overflow-x-auto rounded-md border border-slate-400"
        >
          <h1 class="text-xl font-medium w-full bg-secondary p-2 px-3 text-white">
            ការស្នើរសុំច្បាប់
          </h1>
          <DashTableRequestLeave :leaves="leaves" />
        </div>
      </div>
      <Loading />
    </div>
  </AdminLayout>
</template>
