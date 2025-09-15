<!-- components/loading/Spinner.vue -->
<script setup lang="ts">
const props = defineProps({
  type: {
    type: String,
    default: 'spiner',
  },
})
</script>
<template>
  <div v-if="props.type === 'spiner'" class="flex justify-center items-center py-10">
    <div
      class="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"
    ></div>
  </div>

  <!-- SkeletonLoader.vue -->

  <!-- components/loading/SkeletonLoader.vue -->
  <div
    v-else-if="props.type === 'skeleton'"
    class="p-4 border rounded-lg shadow-sm animate-pulse bg-white dark:bg-slate-800 space-y-4"
  >
    <div class="h-4 bg-slate-300 rounded w-1/2"></div>
    <div class="h-4 bg-slate-300 rounded w-full"></div>
    <div class="h-4 bg-slate-300 rounded w-3/4"></div>
  </div>
  <!-- components/loading/ShimmerEffect.vue -->
  <div v-else class="relative overflow-hidden bg-slate-300 h-4 rounded w-full">
    <div
      class="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent"
    ></div>
  </div>
</template>

<style scoped>
@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
</style>
