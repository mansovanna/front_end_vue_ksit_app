<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { Arror } from '@/stores/icons'
import SmallBox from '@/widgets/SmallBox.vue'
import SmallBoxTableR1 from '@/components/SmallBoxTableR1.vue'
</script>

<template>
  <div class="w-full flex flex-col gap-3 dark:text-white">
    <div
      class="w-full p-4 border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <div class="flex flex-row justify-start items-center gap-1">
        <p class="text-slate-400">Dashbaord</p>
        <component :is="Arror"></component>
        <p>Overrice</p>
      </div>
      <hr class="text-slate-300" />
      <h1 class="text-xl font-bold">Dashbaord</h1>
      <hr class="text-slate-300 dark:text-slate-500" />
      <div class="w-full grid grid-cols-3 gap-4 max-md:grid-cols-1 max-lg:grid-cols-2 mt-1">
        <SmallBox :title="`Total Users`" :value="`200`" />
        <SmallBox :title="`Total Users`" :value="`800`" />
        <SmallBox :title="`Total Users`" :value="`800`" />
      </div>
      <div class="w-full grid grid-cols-4 gap-4 max-md:grid-cols-1 max-lg:grid-cols-2 mt-1">
        <!--  -->
        <SmallBox :title="`Total Users`" :value="`800`" />
        <SmallBox :title="`Total Users`" :value="`800`" />
        <SmallBox :title="`Total Users`" :value="`800`" />
        <SmallBox :title="`Total Users`" :value="`800`" />
      </div>
    </div>

    <!--  -->

    <div class="w-full flex max-md:flex-col flex-row justify-between gap-3 items-start">
      <div
        class="w-[calc(100%-35%)] max-md:w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl overflow-x-auto text-nowrap"
      >
        <SmallBoxTableR1 />
      </div>
      <!--  -->
      <div
        class="w-[calc(100%-55%)] max-md:w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl overflow-x-auto text-nowrap"
      >
        <SmallBoxTableR1 />
      </div>
    </div>
  </div>
</template>
