<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { useAuths } from '@/stores/auth'
import { FemaleWelcome, MaleWelcome } from '@/stores/icons'
import { RouterLink } from 'vue-router'

const autuStor = useAuths()

function submitLogin() {
  autuStor.errorMessages.id_card = autuStor.formData.id_card ? '' : 'សូមបញ្ចូលអត្តសញ្ញាណ'
  autuStor.errorMessages.password = autuStor.formData.password ? '' : 'សូមបញ្ចូលពាក្យសម្ងាត់'

  const hasError = Object.values(autuStor.errorMessages).some((v) => v)
  if (hasError) return

  console.log('Login submitted:', autuStor.formData)
  alert('Login success ✅ (បញ្ជូនទៅ API)')
  autuStor.login(autuStor.formData)
}
</script>

<template>
  <div class="w-full min-h-screen flex flex-col md:flex-row font-Kantumruy">
    <!-- Left: Welcome Info -->
    <div
      class="w-full md:w-1/2 bg-green-800 text-white p-8 flex flex-col justify-center items-center"
    >
      <div class="flex">
        <img :src="FemaleWelcome" class="w-50 max-md:w-40" alt="" />
        <img :src="MaleWelcome" class="w-50 max-md:w-40" alt="" />
      </div>

      <h1 class="text-3xl font-bold mb-4 text-center mt-2">សូមស្វាគមន៍ការចូលប្រព័ន្ធ</h1>
      <p class="text-center max-w-md">
        សូមបញ្ចូលអត្តសញ្ញាណ និង ពាក្យសម្ងាត់របស់អ្នក ដើម្បីចូលប្រើប្រាស់ប្រព័ន្ធអន្តេវាសិកដ្ឋាន។
      </p>
    </div>

    <!-- Right: Login Form -->
    <div class="w-full md:w-1/2 p-6 bg-gray-100 flex justify-center items-center">
      <div class="w-full max-w-md">
        <h2 class="text-2xl font-semibold mb-6">ចូលគណនី</h2>

        <form @submit.prevent="submitLogin" class="flex flex-col gap-6">
          <!-- Login Info -->
          <div class="p-4 border border-slate-400 rounded-xl shadow-sm bg-white">
            <h3 class="font-semibold mb-4">ព័ត៌មានចូលប្រព័ន្ធ</h3>

            <div class="flex flex-col gap-4">
              <!-- ID Card -->
              <div>
                <label class="block mb-1 font-medium"
                  >លេខសម្គាល់ <span class="text-red-500">*</span></label
                >
                <input
                  v-model="autuStor.formData.id_card"
                  type="text"
                  placeholder="លេខសម្គាល់"
                  class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
                />
                <span v-if="autuStor.errorMessages.id_card" class="text-red-600 text-sm mt-1">{{
                  autuStor.errorMessages.id_card
                }}</span>
              </div>

              <!-- Password -->
              <div>
                <label class="block mb-1 font-medium"
                  >ពាក្យសម្ងាត់ <span class="text-red-500">*</span></label
                >
                <input
                  v-model="autuStor.formData.password"
                  type="password"
                  placeholder="បញ្ចូលពាក្យសម្ងាត់"
                  class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
                />
                <span v-if="autuStor.errorMessages.password" class="text-red-600 text-sm mt-1">{{
                  autuStor.errorMessages.password
                }}</span>
              </div>
            </div>
          </div>

          <!-- Submit -->
          <button
            type="submit"
            class="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors flex justify-center items-center gap-2"
            :disabled="autuStor.isLoading"
          >
            <span
              v-if="autuStor.isLoading"
              class="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"
            ></span>
            <span>{{ autuStor.isLoading ? 'កំពុងចូល...' : 'ចូលប្រព័ន្ធ' }}</span>
          </button>

          <!-- Register link -->
          <div class="text-center mt-4">
            <p class="text-gray-600">
              មិនទាន់មានគណនី?
              <RouterLink
                :to="{ name: 'student-register' }"
                class="text-green-600 font-medium hover:underline hover:text-green-700 ml-1"
              >
                ចុះឈ្មោះ
              </RouterLink>
            </p>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
