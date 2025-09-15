<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import ImageSlider from '@/widgets/ImageSlider.vue'
import BoxNotification from '@/widgets/BoxNotification.vue'
import BoxStaff from '@/widgets/BoxStaff.vue'
import { FemaleWelcome, MaleWelcome } from '@/stores/icons'
</script>
<template>
  <div class="w-full flex flex-col gap-4 p-4">
    <div class="w-full flex flex-row max-md:flex-col gap-4 relative">
      <!-- Slider container -->
      <ImageSlider />
      <div class="border rounded-lg border-slate-300 basis-1/3 p-4 bg-white dark:bg-slate-800">
        <BoxNotification />
      </div>
    </div>
    <!-- Welcome to -->
    <div class="w-full">
      <div
        class="w-full bg-white px-2 dark:bg-slate-800 dark:text-white rounded-lg flex max-md:flex-col justify-between items-center gap-2"
      >
        <img class="w-auto max-md:w-50" :src="FemaleWelcome" alt="" />
        <div class="w-full">
          <h1 class="text-3xl font-black font-Kantumruy text-green-500 text-center">
            អន្តេវាសិកដ្ឋាន សូមស្វាគមន៍
          </h1>
          <hr class="my-4" />
          <p class="font-Kantumruy text-center">
            យើងសូមស្វាគមន៍សម្រាប់និស្សិត ដែលមានបំណងមមកស្នាក់នៅក្នុងអន្តេវាសិកដ្ឋាន
            ដើម្បីសិក្សារៀបបន្ដ ថ្នាក់ ៩​+៣ ឬថ្នាក់វិជ្ជាជីវ ថ្នាក់បរិញ្ញាប័ត្ររង​
            និងថ្នាក់បរិញ្ញាប័ត្រ
          </p>
          <div class="w-full flex justify-center items-center mt-4">
            <button
              class="px-5 py-2 bg-blue-600 text-white rounded-full font-Kantumruy hover:bg-blue-500 active:bg-blue-600 cursor-pointer"
            >
              ចុះឈ្មោះស្នាក់នៅ
            </button>
          </div>
        </div>
        <img class="w-auto max-md:w-50" :src="MaleWelcome" alt="" />
      </div>
    </div>

    <!-- Staff -->
    <div
      class="w-full p-4 bg-slate-300 rounded text-xl font-bold dark:bg-slate-800 dark:text-slate-400"
    >
      <h1>បុគ្គលិកគ្រប់គ្រងអន្តេវាសិកដ្ឋាន</h1>
    </div>

    <div class="w-full grid grid-cols-5 gap-4 max-md:grid-cols-1">
      <BoxStaff v-for="i in 8" :key="i" />
    </div>
  </div>
</template>
