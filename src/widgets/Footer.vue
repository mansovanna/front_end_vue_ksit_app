<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { Call, Email, Facebook, Home, Telegram, Youtube } from '@/stores/icons'
</script>

<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="w-full p-4 bg-slate-800 text-white font-Kantumruy">
    <div class="w-full grid grid-cols-3 gap-2 max-md:grid-cols-1">
      <div class="p-1">
        <h1 class="text-2xl">បណ្ដាញសង្គម</h1>
        <div class="mt-1 flex flex-col gap-2">
          <a href="#" class="flex justify-start items-center gap-1 group">
            <component :is="Facebook"></component>
            <span>Facebook: KsitCambodia</span>
          </a>
          <a href="#" class="flex justify-start items-center gap-1 group">
            <component :is="Youtube"></component>
            <span>Youtube: @kampongspeuinstituteoftech</span>
          </a>
        </div>
      </div>
      <div class="p-1">
        <h1 class="text-2xl">អាសយដ្ឋាន</h1>
        <div class="mt-1">
          <a href="#" class="flex gap-2 justify-start items-center">
            <component :is="Home"></component>
            ផ្លូវជាតិលេខ៤៤ ភូមិអូរអង្គុំ ឃុំអមលាំង ស្រុកថ្ពង ខេត្តកំពង់ស្ពឺ
          </a>
        </div>
      </div>
      <div class="p-1">
        <h1 class="text-2xl">ទំនាក់ទំនង</h1>
        <div class="mt-1 flex flex-col gap-2">
          <a href="#" class="flex justify-start items-center gap-1 group">
            <component :is="Telegram"></component>
            <span class="group-hover:underline group-hover:text-blue-500"
              >Telegram: 085 483 609</span
            >
          </a>

          <a href="#" class="flex justify-start items-center gap-1 group">
            <component :is="Call"></component>
            <span class="group-hover:underline group-hover:text-blue-500"
              >លេខទូរស័ព្ទ: 085 483 609 / 010 770 774</span
            >
          </a>

          <a href="#" class="flex justify-start items-center gap-1 group">
            <component :is="Email"></component>
            <span class="group-hover:underline group-hover:text-blue-500"
              >E-mail: info@ksit.edu.kh, bunhe@ksit.edu.kh</span
            >
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
