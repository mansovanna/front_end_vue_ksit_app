<script setup lang="ts">
import { Arror, Camera, Save } from '@/stores/icons'
import { useRoute } from 'vue-router'
import Loading from '@/widgets/Loading.vue'
import { onMounted, ref } from 'vue'
import { useStaffStore } from '@/stores/staff'

// Setup
const route = useRoute()
const staffStore = useStaffStore()

onMounted(() => {
  staffStore.getStaffLists(1)
})

// Password form state
const oldPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const passwordError = ref('')

// Submit password update
function updatePassword() {
  if (!oldPassword.value || !newPassword.value || !confirmPassword.value) {
    passwordError.value = 'All fields are required'
    return
  }

  if (newPassword.value.length < 6) {
    passwordError.value = 'New password must be at least 6 characters'
    return
  }

  if (newPassword.value !== confirmPassword.value) {
    passwordError.value = 'Passwords do not match'
    return
  }

  // All validations passed
  passwordError.value = ''

  // Simulate password update
  console.log('Update password:', {
    old: oldPassword.value,
    new: newPassword.value,
  })

  // Clear fields
  oldPassword.value = ''
  newPassword.value = ''
  confirmPassword.value = ''
}
</script>

<template>
  <div class="w-full flex flex-col gap-3 dark:text-white">
    <!-- Breadcrumb -->
    <div
      class="w-full p-4 border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <div class="w-full flex justify-between items-center">
        <div class="flex flex-row items-center">
          <router-link :to="{ name: 'dashboard' }" class="text-slate-400">Dashboard</router-link>
          <component :is="Arror" class="size-5" />
          <router-link :to="{ name: 'staff-list' }" class="text-slate-400"
            >Staff - List</router-link
          >
          <component :is="Arror" class="size-5" />
          <p class="capitalize">{{ route.name }}</p>
        </div>
      </div>
    </div>

    <!-- Loading state -->
    <div
      v-if="staffStore.loading"
      class="w-full overflow-x-auto border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <Loading />
    </div>

    <!-- Staff profile -->
    <div
      class="w-full overflow-x-auto border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950 p-4"
    >
      <div class="w-full flex justify-between items-center gap-4">
        <h1>Profile Staff</h1>
        <button class="text-white p-1 bg-blue-500 rounded-md hover:bg-blue-400 active:bg-blue-500">
          <component :is="Save" />
        </button>
      </div>

      <!-- Profile image -->
      <div class="w-full p-4 flex justify-center">
        <div class="relative">
          <img
            src="https://t4.ftcdn.net/jpg/04/91/76/63/360_F_491766301_yF6pxwvJnyY4I43PlU6zPEPoY5ZjJLEL.jpg"
            class="size-35 bg-white border-2 border-blue-400 rounded-full"
          />
          <label for="image_profile">
            <input id="image_profile" type="file" hidden />
            <div
              class="size-9 rounded-full bg-blue-500 hover:bg-blue-400 active:bg-blue-500 border-2 p-1 border-white text-white flex justify-center items-center absolute bottom-0.5 right-1 cursor-pointer"
            >
              <component :is="Camera" />
            </div>
          </label>
        </div>
      </div>

      <!-- Profile form -->
      <form>
        <div class="grid grid-cols-3 gap-4">
          <div class="flex flex-col gap-2">
            <label for="first_name">First Name</label>
            <input
              id="first_name"
              type="text"
              class="w-full p-3 border border-slate-400 rounded-md focus:outline-blue-300 focus:ring-4 focus:ring-blue-100"
            />
          </div>
          <div class="flex flex-col gap-2">
            <label for="last_name">Last Name</label>
            <input
              id="last_name"
              type="text"
              class="w-full p-3 border border-slate-400 rounded-md focus:outline-blue-300 focus:ring-4 focus:ring-blue-100"
            />
          </div>
          <div class="flex flex-col gap-2">
            <label for="user_name">User Name</label>
            <input
              id="user_name"
              type="text"
              class="w-full p-3 border border-slate-400 rounded-md focus:outline-blue-300 focus:ring-4 focus:ring-blue-100"
            />
          </div>
          <div class="flex flex-col gap-2">
            <label for="role">Role</label>

            <select
              class="w-full p-[14px] border border-slate-400 rounded-md focus:outline-blue-300 focus:ring-4 focus:ring-blue-100"
              name="role"
              id="role"
            >
              <option value="admin">Admin</option>
              <option value="staff">Staff</option>
              <option value="student">Student</option>
            </select>
          </div>
          <div class="flex flex-col gap-2">
            <label for="roles">Role of Work</label>
            <input
              id="roles"
              type="text"
              class="w-full p-3 border border-slate-400 rounded-md focus:outline-blue-300 focus:ring-4 focus:ring-blue-100"
            />
          </div>
          <div class="flex flex-col gap-2">
            <label for="email">Email</label>
            <input
              id="email"
              type="email"
              class="w-full p-3 border border-slate-400 rounded-md focus:outline-blue-300 focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>
      </form>
    </div>

    <!-- Password change section -->
    <div
      class="w-full overflow-x-auto border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950 p-4"
    >
      <div class="w-full flex justify-between items-center gap-4">
        <h1>Settings</h1>
        <button
          @click="updatePassword"
          class="text-white p-1 bg-blue-500 rounded-md hover:bg-blue-400 active:bg-blue-500"
        >
          <component :is="Save" />
        </button>
      </div>

      <form @submit.prevent>
        <div class="grid grid-cols-3 gap-4 mt-4">
          <div class="flex flex-col gap-2">
            <label for="old_password">Old Password</label>
            <input
              id="old_password"
              type="password"
              v-model="oldPassword"
              class="w-full p-3 border border-slate-400 rounded-md focus:outline-blue-300 focus:ring-4 focus:ring-blue-100"
            />
          </div>
          <div class="flex flex-col gap-2">
            <label for="new_password">New Password</label>
            <input
              id="new_password"
              type="password"
              v-model="newPassword"
              class="w-full p-3 border border-slate-400 rounded-md focus:outline-blue-300 focus:ring-4 focus:ring-blue-100"
            />
          </div>
          <div class="flex flex-col gap-2">
            <label for="confirm_password">Confirm Password</label>
            <input
              id="confirm_password"
              type="password"
              v-model="confirmPassword"
              class="w-full p-3 border border-slate-400 rounded-md focus:outline-blue-300 focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        <!-- Password error -->
        <div v-if="passwordError" class="text-red-500 mt-2">
          {{ passwordError }}
        </div>
      </form>
    </div>
  </div>
</template>
