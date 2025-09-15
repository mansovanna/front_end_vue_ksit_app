<script setup lang="ts">
import { Close, Save } from '@/stores/icons'
import { useStaffStore } from '@/stores/staff'
import { reactive, ref } from 'vue'

const staffStore = useStaffStore()

const staffForm = reactive<StaffModel>({
  first_name: '',
  last_name: '',
  user_name: '',
  email: '',
  phone: '',
  role: '',
  roles: '',
  status: 'active', // ✅ ត្រឹមត្រូវ
  password: '',
  confirm_password: '',
})

const passwordError = ref('')

interface StaffModel {
  first_name: string
  last_name: string
  user_name: string
  email: string
  phone: string
  role: string
  roles: string
  status: 'active' | 'inactive'
  password: string
  confirm_password: string
}

function resetForm() {
  Object.assign(staffForm, {
    first_name: '',
    last_name: '',
    user_name: '',
    email: '',
    phone: '',
    role: 'staff',
    roles: '',
    status: 'active',
    password: '',
    confirm_password: '',
  })
}

function submitForm() {
  // Password match validation
  if (staffForm.password !== staffForm.confirm_password) {
    passwordError.value = 'Passwords do not match!'
    return
  }

  passwordError.value = ''

  // Call your store action or API to add staff
  staffStore.addStaff({ ...staffForm })

  // Reset form after submit
  resetForm()

  // Close the create modal
  staffStore.setModuleCreate()
}
</script>

<template>
  <div
    class="w-full h-screen bg-dark/10 fixed top-0 left-0 right-0 font-Kantumruy font-medium flex justify-center items-center z-50"
  >
    <div
      @click="staffStore.setModuleCreate"
      class="w-full h-screen relative flex justify-center items-center"
    >
      <div
        class="max-w-[40rem] w-full h-auto p-4 bg-white shadow-2xl border border-slate-300 rounded-md absolute"
        @click.stop
      >
        <div class="w-full flex justify-between items-center">
          <h1 class="text-xl">Create Staff</h1>
          <button
            @click="staffStore.setModuleCreate"
            class="size-8 rounded-full cursor-pointer bg-red-500 hover:bg-red-400 active:bg-red-500 flex justify-center items-center text-white"
          >
            <component :is="Close" />
          </button>
        </div>

        <hr class="text-slate-300 my-2" />

        <form @submit.prevent="submitForm">
          <div class="w-full grid grid-cols-2 gap-4">
            <div>
              <label for="first_name">First Name</label>
              <input
                id="first_name"
                type="text"
                v-model="staffForm.first_name"
                class="w-full p-3 border border-slate-200 rounded-md mt-1"
              />
            </div>

            <div>
              <label for="last_name">Last Name</label>
              <input
                id="last_name"
                type="text"
                v-model="staffForm.last_name"
                class="w-full p-3 border border-slate-200 rounded-md mt-1"
              />
            </div>

            <div>
              <label for="user_name">User Name</label>
              <input
                id="user_name"
                type="text"
                v-model="staffForm.user_name"
                class="w-full p-3 border border-slate-200 rounded-md mt-1"
              />
            </div>

            <div>
              <label for="phone">Phone Number</label>
              <input
                id="phone"
                type="text"
                v-model="staffForm.phone"
                class="w-full p-3 border border-slate-200 rounded-md mt-1"
              />
            </div>

            <div>
              <label for="email">Email</label>
              <input
                id="email"
                type="email"
                v-model="staffForm.email"
                class="w-full p-3 border border-slate-200 rounded-md mt-1"
              />
            </div>

            <div>
              <label for="roles">Roles of Work</label>
              <input
                id="roles"
                type="text"
                v-model="staffForm.roles"
                class="w-full p-3 border border-slate-200 rounded-md mt-1"
              />
            </div>

            <div>
              <label for="password">Password</label>
              <input
                id="password"
                type="password"
                v-model="staffForm.password"
                class="w-full p-3 border border-slate-200 rounded-md mt-1"
              />
            </div>

            <div>
              <label for="confirm_password">Confirm Password</label>
              <input
                id="confirm_password"
                type="password"
                v-model="staffForm.confirm_password"
                class="w-full p-3 border border-slate-200 rounded-md mt-1"
              />
            </div>
          </div>

          <div v-if="passwordError" class="text-red-500 text-sm mt-2">
            {{ passwordError }}
          </div>

          <div class="w-full flex justify-end mt-4">
            <button
              type="submit"
              class="px-4 py-2 flex items-center gap-1 rounded-md bg-blue-600 text-white hover:bg-blue-400 active:bg-blue-500"
            >
              <component :is="Save" />
              <span>Save</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
