<!-- eslint-disable vue/multi-word-component-names -->
<!-- Login.vue -->
<script setup lang="ts">
import { Lock, Logo, User } from '@/stores/icon'
import { ref } from 'vue'

// Form state
const email = ref('')
const password = ref('')

// Validation state
const emailError = ref('')
const passwordError = ref('')

// Submit function
const login = () => {
  // Reset errors
  emailError.value = ''
  passwordError.value = ''

  let valid = true

  // Basic validation
  if (!email.value) {
    emailError.value = 'Email/Phone/Student ID is required'
    valid = false
  }

  if (!password.value) {
    passwordError.value = 'Password is required'
    valid = false
  }

  if (!valid) return

  // If valid, submit
  console.log({ email: email.value, password: password.value })
  alert('Login submitted!')
}
</script>

<template>
  <div
    class="min-h-screen flex max-md:flex-col items-center justify-between bg-gray-100 font-kantumruy-pro"
  >
    <div
      class="w-1/2 h-screen bg-emerald-600 flex flex-col justify-center items-center gap-2 max-md:hidden"
    >
      <img :src="Logo" alt="" class="rounded-full size-30" />
      <p class="text-white font-medium">Dorm KSIT</p>
    </div>

    <div class="w-1/2 max-md:w-full h-screen flex justify-center items-center p-5">
      <div class="w-full max-w-md bg-white border border-slate-200 rounded-md shadow-2xl p-4">
        <h1 class="font-black text-2xl">Welcome,</h1>
        <p class="text-slate-400">Please login to continue</p>

        <form @submit.prevent="login" class="mt-5">
          <!-- Email -->

          <div>
            <div class="relative">
              <input
                type="text"
                v-model="email"
                class="w-full p-2 pl-9 border border-slate-200 rounded-md bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
                placeholder="Email | Phone | Student ID"
              />
              <div
                class="absolute left-0 top-0 bottom-0 flex justify-center items-center p-2 text-slate-600"
              >
                <component :is="User"></component>
              </div>
            </div>
            <span v-if="emailError" class="text-red-500 text-sm mt-1">{{ emailError }}</span>
          </div>

          <!-- Password -->
          <div>
            <div class="relative mt-4">
              <input
                type="password"
                v-model="password"
                class="w-full p-2 pl-9 border border-slate-200 rounded-md bg-slate-50 focus:ring-2 focus:ring-sky-500 outline-none"
                placeholder="Password"
              />
              <div
                class="absolute left-0 top-0 bottom-0 flex justify-center items-center p-2 text-slate-600"
              >
                <component :is="Lock"></component>
              </div>
            </div>
            <span v-if="passwordError" class="text-red-500 text-sm mt-1">{{ passwordError }}</span>
          </div>

          <!-- Submit -->
          <div class="w-full">
            <button
              type="submit"
              class="w-full p-2 text-white mt-4 rounded-md text-center font-medium cursor-pointer bg-emerald-600 active:bg-emerald-600 hover:bg-emerald-500"
            >
              Login
            </button>
          </div>

          <!-- Help -->
          <div class="w-full flex justify-between items-center gap-2 text-slate-500 mt-4">
            <p>Forgot username or password?</p>
            <router-link to="#" class="text-amber-400">Get Help!</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
