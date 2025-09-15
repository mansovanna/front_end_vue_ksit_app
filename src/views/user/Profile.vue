<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { ref } from 'vue'
import LayoutStudent from '@/layouts/LayoutStudent.vue'
import { Edit } from '@/stores/icons'

// Modals
const showChangePasswordModal = ref(false)
const showEditProfileModal = ref(false)
const showLogoutModal = ref(false)

const fileInput = ref<HTMLInputElement | null>(null)

interface Student {
  id_card: string
  password: string
  confirm_password: string
  first_name: string
  last_name: string
  user_name: string
  date_of_birth: string
  address: string
  phone: string
  phone_parent: string
  level: string
  major: string
  year: number
}

const student = ref<Student>({
  id_card: 'STU2025001',
  password: '',
  confirm_password: '',
  first_name: 'Jon',
  last_name: 'Dara',
  user_name: 'jondara',
  date_of_birth: '2000-01-01',
  address: 'Phnom Penh, Cambodia',
  phone: '+855 12345678',
  phone_parent: '+855 87654321',
  level: 'Intermediate',
  major: 'Computer Science',
  year: 2,
})

// Profile Image
const profileImage = ref<string>('https://cdn-icons-png.flaticon.com/512/3135/3135715.png')

// Handle image upload
function handleImageUpload(event: Event) {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    const file = target.files[0]
    const reader = new FileReader()
    reader.onload = (e) => {
      profileImage.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

// Validation for password
const passwordError = ref('')

// Functions
function submitChangePassword() {
  passwordError.value = ''
  if (!student.value.password || !student.value.confirm_password) {
    passwordError.value = 'សូមបំពេញគ្រប់ចន្លោះ!'
    return
  }
  if (student.value.password !== student.value.confirm_password) {
    passwordError.value = 'ពាក្យសម្ងាត់ថ្មីមិនត្រូវគ្នា!'
    return
  }
  alert('Password changed successfully!')
  showChangePasswordModal.value = false
  student.value.password = ''
  student.value.confirm_password = ''
}

function submitEditProfile() {
  console.log('Profile:', student.value)
  console.log('Profile Image:', profileImage.value)
  alert('Profile updated successfully!')
  showEditProfileModal.value = false
}

function confirmLogout() {
  alert('You have been logged out!')
  showLogoutModal.value = false
}
</script>

<template>
  <LayoutStudent>
    <div
      class="w-full flex flex-col gap-6 p-6 font-Kantumruy min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors"
    >
      <!-- Profile Header Card -->
      <div
        class="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 bg-white dark:bg-slate-800 shadow-md flex flex-col md:flex-row items-center md:items-start gap-6 transition-colors"
      >
        <!-- Avatar -->
        <div class="relative">
          <img
            class="w-32 h-32 rounded-full object-cover shadow-md border-4 border-white dark:border-slate-700"
            :src="profileImage"
            alt="Profile"
          />
          <input
            type="file"
            accept="image/*"
            class="hidden"
            ref="fileInput"
            @change="handleImageUpload"
          />
          <button
            @click="fileInput?.click()"
            class="absolute bottom-1 right-1 bg-green-600 hover:bg-green-700 text-white text-xs p-1 cursor-pointer rounded-full shadow"
          >
            <component :is="Edit" />
          </button>
        </div>

        <!-- Info -->
        <div class="flex-1 text-center md:text-left">
          <h1 class="text-3xl font-bold text-gray-800 dark:text-gray-100">
            {{ student.first_name }} {{ student.last_name }}
          </h1>
          <p class="text-gray-500 dark:text-gray-400">🎓 Student</p>

          <!-- Quick details -->
          <div class="flex flex-wrap gap-4 mt-4 text-sm text-gray-600 dark:text-gray-300">
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full"
              >ID: {{ student.id_card }}</span
            >
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full"
              >Username: {{ student.user_name }}</span
            >
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full">{{
              student.date_of_birth
            }}</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full"
              >Level: {{ student.level }}</span
            >
          </div>
        </div>
      </div>

      <!-- Details Section -->
      <div class="grid md:grid-cols-2 gap-6">
        <!-- Personal Info -->
        <div
          class="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 bg-white dark:bg-slate-800 shadow transition-colors"
        >
          <h2 class="text-lg font-bold text-gray-700 dark:text-gray-200 mb-4">
            👤 Personal Information
          </h2>
          <div class="space-y-3 text-gray-600 dark:text-gray-300 text-sm">
            <p>
              <span class="font-semibold">Full Name:</span> {{ student.first_name }}
              {{ student.last_name }}
            </p>
            <p><span class="font-semibold">Date of Birth:</span> {{ student.date_of_birth }}</p>
            <p><span class="font-semibold">Level:</span> {{ student.level }}</p>
            <p><span class="font-semibold">Major:</span> {{ student.major }}</p>
            <p><span class="font-semibold">Year:</span> {{ student.year }}</p>
          </div>
        </div>

        <!-- Contact Info -->
        <div
          class="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 bg-white dark:bg-slate-800 shadow transition-colors"
        >
          <h2 class="text-lg font-bold text-gray-700 dark:text-gray-200 mb-4">
            📞 Contact Information
          </h2>
          <div class="space-y-3 text-gray-600 dark:text-gray-300 text-sm">
            <p><span class="font-semibold">Address:</span> {{ student.address }}</p>
            <p><span class="font-semibold">Phone:</span> {{ student.phone }}</p>
            <p><span class="font-semibold">Parent Phone:</span> {{ student.phone_parent }}</p>
          </div>
        </div>
      </div>

      <!-- Account Settings -->
      <div
        class="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 bg-white dark:bg-slate-800 shadow transition-colors"
      >
        <h2 class="text-lg font-bold text-gray-700 dark:text-gray-200 mb-4">⚙️ Account Settings</h2>
        <div class="flex flex-col md:flex-row gap-3">
          <button
            @click="showChangePasswordModal = true"
            class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow text-sm"
          >
            Change Password
          </button>
          <button
            @click="showEditProfileModal = true"
            class="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow text-sm"
          >
            Edit Profile
          </button>
          <button
            @click="showLogoutModal = true"
            class="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow text-sm"
          >
            Logout
          </button>
        </div>
      </div>

      <!-- Change Password Modal -->
      <transition name="fade">
        <div
          v-if="showChangePasswordModal"
          class="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 p-4"
        >
          <div
            class="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl max-w-md w-full p-6 relative"
          >
            <button
              @click="showChangePasswordModal = false"
              class="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-200 transition rounded-full p-1"
            >
              ✕
            </button>
            <h2 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
              🔒 Change Password
            </h2>
            <div class="space-y-3">
              <input
                v-model="student.password"
                type="password"
                placeholder="New Password"
                class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
              />
              <input
                v-model="student.confirm_password"
                type="password"
                placeholder="Confirm New Password"
                class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
              />
              <p v-if="passwordError" class="text-red-500 text-sm">{{ passwordError }}</p>
            </div>
            <button
              @click="submitChangePassword"
              class="mt-4 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
            >
              Submit
            </button>
          </div>
        </div>
      </transition>

      <!-- Edit Profile Modal -->
      <!-- Edit Profile Modal -->
      <transition name="fade">
        <div
          v-if="showEditProfileModal"
          class="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 p-4"
        >
          <div
            class="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl max-w-lg w-full p-6 relative max-h-[90vh] flex flex-col"
          >
            <button
              @click="showEditProfileModal = false"
              class="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-200 transition rounded-full p-1"
            >
              ✕
            </button>
            <h2 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex-shrink-0">
              ✏️ Edit Profile
            </h2>

            <!-- Scrollable Form -->
            <div class="overflow-y-auto pr-2 flex-1">
              <!-- Image Upload -->
              <div class="flex flex-col items-center mb-4">
                <img
                  :src="profileImage"
                  class="w-24 h-24 rounded-full object-cover border-2 border-slate-300 dark:border-slate-600 mb-2"
                  alt="Profile"
                />
                <input type="file" accept="image/*" @change="handleImageUpload" />
              </div>

              <div class="space-y-3 text-sm text-gray-700 dark:text-gray-300">
                <input
                  v-model="student.id_card"
                  placeholder="ID Card"
                  class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
                />
                <input
                  v-model="student.user_name"
                  placeholder="Username"
                  class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
                />
                <input
                  v-model="student.first_name"
                  placeholder="First Name"
                  class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
                />
                <input
                  v-model="student.last_name"
                  placeholder="Last Name"
                  class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
                />
                <input
                  v-model="student.date_of_birth"
                  type="date"
                  placeholder="Date of Birth"
                  class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
                />
                <input
                  v-model="student.address"
                  placeholder="Address"
                  class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
                />
                <input
                  v-model="student.phone"
                  placeholder="Phone"
                  class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
                />
                <input
                  v-model="student.phone_parent"
                  placeholder="Parent Phone"
                  class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
                />
                <input
                  v-model="student.level"
                  placeholder="Level"
                  class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
                />
                <input
                  v-model="student.major"
                  placeholder="Major"
                  class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
                />
                <input
                  v-model="student.year"
                  type="number"
                  placeholder="Year"
                  class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600"
                />
              </div>
            </div>

            <button
              @click="submitEditProfile"
              class="mt-4 w-full py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg flex-shrink-0"
            >
              Save Changes
            </button>
          </div>
        </div>
      </transition>

      <!-- Logout Confirmation Modal -->
      <transition name="fade">
        <div
          v-if="showLogoutModal"
          class="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 p-4"
        >
          <div
            class="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl max-w-sm w-full p-6 relative"
          >
            <button
              @click="showLogoutModal = false"
              class="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-200 transition rounded-full p-1"
            >
              ✕
            </button>
            <h2 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
              ⚠️ Confirm Logout
            </h2>
            <p class="text-gray-700 dark:text-gray-300 mb-6">Are you sure you want to logout?</p>
            <div class="flex justify-end gap-3">
              <button
                @click="showLogoutModal = false"
                class="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded-lg"
              >
                Cancel
              </button>
              <button
                @click="confirmLogout"
                class="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </LayoutStudent>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
