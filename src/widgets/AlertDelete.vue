<script setup lang="ts">
import { Delete } from '@/stores/icons'

const emit = defineEmits<{
  (e: 'return', resulf: boolean): void
}>()
</script>

<template>
  <div
    class="w-full h-screen bg-dark/10 dark:bg-dark/70 fixed top-0 left-0 right-0 font-Kantumruy font-medium flex justify-center items-center z-50"
  >
    <!--  -->
    <div class="w-full h-screen relative flex justify-center items-center">
      <div
        class="max-w-[20rem] w-full h-auto p-4 dark:bg-dark bg-white shadow-2xl border dark:border-slate-500 border-slate-300 rounded-md absolute"
        @click.stop
      >
        <div class="w-full flex justify-center items-center relative">
          <div class="w-full flex justify-center items-center absolute -top-[3.5rem]">
            <!--  -->
            <div
              class="size-20 bg-white rounded-full dark:bg-dark border-t border-slate-400 flex justify-center items-center"
            >
              <component class="size-10 animate-bounce text-red-500" :is="Delete"></component>
            </div>

            <!--  -->
          </div>
          <h2 class="mt-6 text-xl text-red-500">Do you want delete now?</h2>
        </div>
        <!-- <p class="text-center font-Kantumruy font-normal">
          Please check befor you can start agian yes or no
        </p> -->
        <div class="w-full flex justify-between items-center gap-4 mt-4">
          <button
            @click="emit('return', false)"
            class="px-3 py-2 w-20 text-white bg-red-500 hover:bg-red-400 active:bg-red-500 cursor-pointer rounded-lg shadow-2xl"
          >
            No
          </button>

          <button
            @click="emit('return', true)"
            class="px-3 py-2 w-20 text-white bg-blue-500 hover:bg-blue-400 active:bg-blue-500 cursor-pointer rounded-lg shadow-2xl"
          >
            Yes
          </button>
        </div>

        <!--  -->
      </div>
    </div>
  </div>
</template>
