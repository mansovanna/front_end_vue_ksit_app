<script setup lang="ts">
import { defineProps } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    default: '0',
  },
})
</script>

<template>
  <div class="w-full h-20 bg-secondary/10 rounded-md p-3 flex justify-center relative">
    <span class="p-1 bg-secondary rounded-full absolute left-10 bottom-2 top-2"></span>
    <div class="text-center">
      <h4 class="font-medium text-gray-500">{{ props.title ?? 'null' }}</h4>
      <p class="font-medium text-2xl">{{ props.value ?? 0 }}</p>
    </div>
  </div>
</template>
