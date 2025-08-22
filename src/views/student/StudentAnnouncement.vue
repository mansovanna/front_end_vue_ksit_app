<!-- eslint-disable vue/multi-word-component-names -->
<!-- Announcement -->
<script setup lang="ts">
import StudentLayout from '@/layouts/StudentLayout.vue'
</script>

<template>
  <StudentLayout>
    <div class="w-full flex justify-center p-4">
      <!-- A4 container -->
      <div class="bg-white shadow-md border rounded-md p-8" style="width: 210mm; min-height: 297mm">
        <h1 class="text-2xl font-bold text-center mb-6">Announcement</h1>

        <div class="text-base leading-relaxed">
          <p>
            This is the content of the announcement. You can add paragraphs, tables, or anything
            else you need here.
          </p>
        </div>
      </div>
    </div>
  </StudentLayout>
</template>
