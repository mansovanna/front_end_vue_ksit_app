<!-- eslint-disable vue/multi-word-component-names -->
<!-- StudentPolicyA4.vue -->
<script setup lang="ts">
import StudentLayout from '@/layouts/StudentLayout.vue'
import { ref } from 'vue'

// Example policy data
const policies = ref([
  {
    id: 1,
    title: 'Dormitory Rules',
    category: 'Housing',
    effectiveDate: '2025-08-01',
    status: 'Active',
    description:
      'All students must respect dormitory regulations including quiet hours, cleanliness, and guest policies.',
  },
  {
    id: 2,
    title: 'IT Usage Policy',
    category: 'IT',
    effectiveDate: '2025-07-15',
    status: 'Active',
    description:
      'Students must use school IT resources responsibly, including internet access, software usage, and data privacy.',
  },
])
</script>

<template>
  <StudentLayout>
    <div class="flex justify-center py-6 bg-gray-100">
      <!-- A4 Paper -->
      <div class="a4-paper p-6 bg-white shadow-md">
        <h1 class="text-2xl font-bold mb-4 text-center">Internal Policies & Regulations</h1>

        <div v-for="policy in policies" :key="policy.id" class="mb-6 border-b pb-4">
          <h2 class="font-semibold text-lg mb-1">{{ policy.title }}</h2>
          <p class="text-sm text-gray-600 mb-1"><strong>Category:</strong> {{ policy.category }}</p>
          <p class="text-sm text-gray-600 mb-1">
            <strong>Effective Date:</strong> {{ policy.effectiveDate }}
          </p>
          <p class="mb-2">
            <strong>Status:</strong>
            <span
              class="px-2 py-1 text-xs font-semibold rounded-full"
              :class="{
                'bg-green-100 text-green-700': policy.status === 'Active',
                'bg-yellow-100 text-yellow-700': policy.status === 'Draft',
                'bg-red-100 text-red-700': policy.status === 'Inactive',
              }"
            >
              {{ policy.status }}
            </span>
          </p>
          <p class="text-gray-700">{{ policy.description }}</p>
        </div>
      </div>
    </div>
  </StudentLayout>
</template>

<style scoped>
/* A4 Paper dimensions */
.a4-paper {
  width: 210mm;
  min-height: 297mm;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.2);
  background-color: white;
}
</style>
