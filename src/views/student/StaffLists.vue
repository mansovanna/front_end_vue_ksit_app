<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import StudentLayout from '@/layouts/StudentLayout.vue'
import StudentDetailsStaff from '@/components/StudentDetailsStaff.vue'
</script>

<template>
  <StudentLayout>
    <div class="w-full p-4 flex gap-4">
      <!--  -->
      <div class="w-full grid grid-cols-3 gap-4 max-md:grid-cols-1 max-xl:grid-cols-2">
        <StudentDetailsStaff />
        <StudentDetailsStaff />
        <StudentDetailsStaff />
      </div>
    </div>
  </StudentLayout>
</template>
