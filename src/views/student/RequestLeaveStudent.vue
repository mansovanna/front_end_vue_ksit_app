<script setup lang="ts">
import StudentLayout from '@/layouts/StudentLayout.vue'
import { Arrow } from '@/stores/icon'
import { useRoute } from 'vue-router'
import { ref } from 'vue'

const route = useRoute()

// Form state
const name = ref('')
const startDate = ref('')
const endDate = ref('')
const reason = ref('')

// Example submit handler
function submitLeave() {
  alert(`Leave request submitted:
Name: ${name.value}
Start: ${startDate.value}
End: ${endDate.value}
Reason: ${reason.value}`)
}
</script>

<template>
  <StudentLayout>
    <div class="w-full p-6 flex flex-col space-y-4">
      <!-- Header -->
      <div class="w-full bg-white rounded-md border border-slate-400 p-4">
        <div class="flex items-center justify-between font-kantumruy-pro">
          <div class="flex justify-start items-center gap-2">
            <router-link
              :to="{ name: 'history-leave' }"
              class="text-slate-400 hover:text-secondary hover:underline"
              >Request Leave</router-link
            >
            <component class="size-4" :is="Arrow"></component>
            <p class="capitalize">{{ route.name }}</p>
          </div>
        </div>
        <hr class="my-2 text-slate-300" />
      </div>

      <!-- Leave Form -->
      <div class="w-full bg-white rounded-xl border border-slate-400 p-6 space-y-4">
        <div class="flex flex-col sm:flex-row gap-4">
          <input
            v-model="name"
            type="text"
            placeholder="Your Name"
            class="w-full sm:w-1/3 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            v-model="startDate"
            type="date"
            placeholder="Start Date"
            class="w-full sm:w-1/3 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            v-model="endDate"
            type="date"
            placeholder="End Date"
            class="w-full sm:w-1/3 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <textarea
          v-model="reason"
          placeholder="Reason for leave..."
          class="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          rows="3"
        ></textarea>

        <button
          @click="submitLeave"
          class="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Submit Leave Request
        </button>
      </div>
    </div>
  </StudentLayout>
</template>
