<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div
    class="w-full bg-white dark:bg-dark dark:text-white p-4 rounded-xl border border-slate-300 dark:border-slate-700 relative flex flex-row justify-center items-center gap-3"
  >
    <span class="p-1 bg-violet-500 absolute top-3 bottom-3 left-5 rounded-full"></span>
    <div class="text-center">
      <h1>{{ props.title }}</h1>
      <p class="font-bold text-3xl">{{ props.value }}</p>
    </div>
  </div>
</template>
