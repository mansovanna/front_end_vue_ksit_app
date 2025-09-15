<script setup lang="ts">
import { Arror, Lock, User } from '@/stores/icons'
import { useRoute } from 'vue-router'
import Loading from '@/widgets/Loading.vue'
import HistoryStudentBoxTableProfile from './box_table/HistoryStudentBoxTableProfile.vue'
import HistoryStudentBoxTableLeaves from './box_table/HistoryStudentBoxTableLeaves.vue'
import HistoryStudentBoxTablePayment from './box_table/HistoryStudentBoxTablePayment.vue'

// Setup
const route = useRoute()
</script>

<template>
  <div class="w-full flex flex-col gap-3 dark:text-white">
    <!-- Breadcrumb -->
    <div
      class="w-full p-4 border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <div class="w-full flex justify-between items-center">
        <div class="flex flex-row items-center">
          <router-link :to="{ name: 'dashboard' }" class="text-slate-400">Dashboard</router-link>
          <component :is="Arror" class="size-5" />
          <router-link :to="{ name: 'student-lists' }" class="text-slate-400"
            >Student-List</router-link
          >
          <component :is="Arror" class="size-5" />
          <p class="capitalize">{{ route.name }}</p>
        </div>
      </div>
    </div>

    <!-- Loading state -->
    <div
      v-if="false"
      class="w-full overflow-x-auto border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <Loading />
    </div>

    <!-- Student profile -->
    <div
      class="w-full overflow-x-auto border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950 p-4"
    >
      <div class="w-full flex justify-between items-center gap-4">
        <h1 class="font-Kantumruy font-medium text-slate-400">Student Profile</h1>
        <!-- <button class="text-white p-1 bg-blue-500 rounded-md hover:bg-blue-400 active:bg-blue-500">
          <component :is="Save" />
        </button> -->
      </div>
      <hr class="w-full text-slate-200 dark:text-slate-600" />

      <!-- Profile image -->
      <div class="flex text-nowrap justify-start items-start gap-3 max-md:flex-col">
        <div class="w-full max-w-[340px] p-4 flex justify-start">
          <!--  -->
          <div class="flex justify-start items-center gap-2">
            <img
              class="size-25 rounded-full object-cover object-center border-4 border-blue-500 dark:border-white"
              src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"
              alt=""
            />
            <div class="space-y-1">
              <h1 class="text-2xl font-medium font-Kantumruy">សុវណ្ណ ដារ៉ា</h1>
              <p class="font-asap font-medium text-xs text-slate-500">User Name: Sovan Dara</p>
              <p class="font-asap font-medium text-xs text-slate-500">ID CARD: 1100229988</p>
              <p class="font-asap font-medium text-xs text-slate-500">Phone: +855-969-009-524</p>
            </div>
          </div>
        </div>
        <!--  -->

        <div class="w-full">
          <div class="flex gap-2">
            <!-- <component class="text-slate-500" :is="View"></component> -->
            <h1 class="text-slate-500">Personal</h1>
          </div>
          <hr class="text-slate-300 dark:text-slate-600" />
          <!--  -->
          <div class="flex flex-wrap space-x-4 space-y-1 pt-2 w-full text-wrap">
            <div class="text-sm">
              <h3 class="text-slate-400">Date of Birth:</h3>
              <p>30-06-2000</p>
              <p></p>
            </div>
            <div class="text-sm">
              <h3 class="text-slate-400">Phone Paren:</h3>
              <p>000-000-0000</p>
              <p></p>
            </div>
            <div class="text-sm">
              <h3 class="text-slate-400 text-sm">Address:</h3>
              <p>Por Village, Kompong Chhnange Destric,</p>
              <p></p>
            </div>
            <div class="text-sm">
              <h3 class="text-slate-400 text-sm">Major:</h3>
              <p>Computer Science</p>
              <p></p>
            </div>
            <div class="text-sm">
              <h3 class="text-slate-400 text-sm">Level:</h3>
              <p>Basquler</p>
              <p></p>
            </div>
            <div class="text-sm">
              <h3 class="text-slate-400 text-sm">Year:</h3>
              <p>3</p>
              <p></p>
            </div>
            <div class="text-sm">
              <h3 class="text-slate-400 text-sm">Status:</h3>
              <p class="px-2 bg-green-600 rounded-full text-white">Active</p>
              <p></p>
            </div>
          </div>
        </div>
      </div>

      <hr class="w-full text-slate-200 dark:text-slate-600" />
      <div class="w-full flex justify-between items-center gap-4">
        <h1 class="font-Kantumruy font-medium text-slate-400">Settings</h1>
        <!-- <button class="text-white p-1 bg-blue-500 rounded-md hover:bg-blue-400 active:bg-blue-500">
          <component :is="Save" />
        </button> -->
      </div>
      <button class="flex gap-2 items-centerr text-blue-400 cursor-pointer hover:underline">
        <component :is="User"></component>
        <span>ធ្វើបច្ចុប្បន្នភាពប្រវត្តិរូប</span>
      </button>
      <button class="flex gap-2 items-center text-red-400 cursor-pointer hover:underline">
        <component :is="Lock"></component>
        <span>ធ្វើបច្ចុប្បន្នភាពលេខសម្ងាត់</span>
      </button>
    </div>

    <!-- Stays -->
    <div
      class="rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950 border border-slate-300 overflow-clip"
    >
      <div class="w-full p-4 pb-3">
        <h1 class="font-Kantumruy font-medium text-slate-500">ប្រវត្តិស្នាក់នៅ</h1>
      </div>
      <div class="w-full text-nowrap flex flex-col gap-2">
        <HistoryStudentBoxTableProfile />
        <!-- --------------------- -->
      </div>
    </div>

    <!-- Payment -->
    <div
      class="rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950 border border-slate-300 overflow-clip"
    >
      <div class="w-full p-4 pb-3">
        <h1 class="font-Kantumruy font-medium text-slate-500">ប្រវត្តិសុំបង់ប្រាក់</h1>
      </div>
      <div class="w-full text-nowrap flex flex-col gap-2">
        <HistoryStudentBoxTablePayment />
        <!-- --------------------- -->
      </div>
    </div>
    <!--  -->
    <!-- Stays -->
    <div
      class="rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950 border border-slate-300 overflow-clip"
    >
      <div class="w-full p-4 pb-3">
        <h1 class="font-Kantumruy font-medium text-slate-500">ប្រវត្តិសុំច្បាប់</h1>
      </div>
      <div class="w-full text-nowrap flex flex-col gap-2">
        <HistoryStudentBoxTableLeaves />
        <!-- --------------------- -->
      </div>
    </div>
  </div>
</template>
