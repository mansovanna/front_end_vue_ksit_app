<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { useAuths } from '@/stores/auth'
import { FemaleWelcome, MaleWelcome } from '@/stores/icons'
import { watch } from 'vue'

const autuStor = useAuths()

// Watch password & confirm password
watch([() => autuStor.formData.password, () => autuStor.formData.confirm_password], () => {
  if (autuStor.formData.password && autuStor.formData.confirm_password) {
    autuStor.errorMessages.confirm_password =
      autuStor.formData.password !== autuStor.formData.confirm_password
        ? 'ពាក្យសម្ងាត់ និង បញ្ជាក់ពាក្យសម្ងាត់ មិនផ្គូផ្គង!'
        : ''
  }
})

// Submit
function submitForm() {
  // Reset errors
  autuStor.errorMessages.id_card = autuStor.formData.id_card ? '' : 'សូមបំពេញលេខសម្គាល់និស្សិត'
  autuStor.errorMessages.password = autuStor.formData.password ? '' : 'សូមបំពេញពាក្យសម្ងាត់'
  autuStor.errorMessages.confirm_password = autuStor.formData.confirm_password
    ? autuStor.errorMessages.confirm_password
    : 'សូមបញ្ជាក់ពាក្យសម្ងាត់'
  autuStor.errorMessages.first_name = autuStor.formData.first_name ? '' : 'សូមបំពេញនាមខ្លួន'
  autuStor.errorMessages.last_name = autuStor.formData.last_name ? '' : 'សូមបំពេញគោត្តនាម'
  autuStor.errorMessages.date_of_birth = autuStor.formData.date_of_birth
    ? ''
    : 'សូមបំពេញថ្ងៃ ខែ ឆ្នាំកំណើត'
  autuStor.errorMessages.phone = autuStor.formData.phone ? '' : 'សូមបំពេញទូរស័ព្ទ'

  const hasError = Object.values(autuStor.errorMessages).some((v) => v)
  if (hasError) return

  console.log('Form submitted:', autuStor.formData)
  alert(
    `អ្នកបានដាក់ពាក្យស្នាក់នៅសម្រាប់: ${autuStor.formData.first_name} ${autuStor.formData.last_name}`,
  )

  autuStor.register(autuStor.formData)
}
</script>

<template>
  <div class="w-full min-h-screen flex flex-col md:flex-row font-Kantumruy">
    <!-- Left: Dorm Info -->
    <div
      class="w-full md:w-1/2 bg-green-800 text-white p-4 flex flex-col justify-center items-center"
    >
      <div class="flex">
        <img :src="FemaleWelcome" class="w-50 max-md:w-40" alt="" />
        <img :src="MaleWelcome" class="w-50 max-md:w-40" alt="" />
      </div>
      <h1 class="text-3xl font-bold mb-4 text-center mt-2">
        អន្តេវាសិកដ្ឋាន សូមស្វាគមន៍សិស្សនិស្សិតថ្មី
      </h1>
      <h1 class="text-3xl font-bold mb-4 text-center">
        ពាក្យស្នើរសុំស្នាក់អន្តេវាសិកដ្ឋាន នៃវិទ្យាស្ថានបច្ចេកវិទ្យាកំពង់ស្ពឺ
      </h1>
      <p class="text-center">
        សូមបំពេញទម្រង់ការចុះឈ្មោះដើម្បីដាក់ពាក្យស្នាក់នៅក្នុងអន្តេវាសិកដ្ឋានសម្រាប់សិស្សនិស្សិតថ្មី។
        សូមធ្វើឲ្យប្រាកដថាព័ត៌មានរបស់អ្នកត្រឹមត្រូវ។
      </p>
    </div>

    <!-- Right: Form -->
    <div class="w-full md:w-1/2 p-4 overflow-y-auto bg-gray-100">
      <h2 class="text-2xl font-semibold mb-4">ទម្រង់ចុះឈ្មោះសិស្ស</h2>

      <form @submit.prevent="submitForm" class="flex flex-col gap-6">
        <!-- Login Info -->
        <div
          class="p-4 border border-slate-400 dark:border-slate-500-slate-400 dark:border dark:border-slate-500-slate-500 rounded-xl shadow-sm bg-white"
        >
          <h3 class="font-semibold mb-2">ព័ត៌មានចូលប្រព័ន្ធ</h3>
          <div class="flex flex-col gap-4">
            <div>
              <label class="block mb-1 font-medium"
                >លេខសម្គាល់និស្សិត <span class="text-red-500">*</span></label
              >
              <input
                v-model="autuStor.formData.id_card"
                type="text"
                placeholder="លេខសម្គាល់និស្សិត"
                class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
              />
              <span v-if="autuStor.errorMessages.id_card" class="text-red-600 text-sm mt-1">{{
                autuStor.errorMessages.id_card
              }}</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block mb-1 font-medium"
                  >ពាក្យសម្ងាត់ <span class="text-red-500">*</span></label
                >
                <input
                  v-model="autuStor.formData.password"
                  type="password"
                  placeholder="បញ្ចូលពាក្យសម្ងាត់"
                  class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
                />
                <span v-if="autuStor.errorMessages.password" class="text-red-600 text-sm mt-1">{{
                  autuStor.errorMessages.password
                }}</span>
              </div>
              <div>
                <label class="block mb-1 font-medium"
                  >បញ្ជាក់ពាក្យសម្ងាត់ <span class="text-red-500">*</span></label
                >
                <input
                  v-model="autuStor.formData.confirm_password"
                  type="password"
                  placeholder="បញ្ជាក់ពាក្យសម្ងាត់"
                  class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
                />
                <span
                  v-if="autuStor.errorMessages.confirm_password"
                  class="text-red-600 text-sm mt-1"
                  >{{ autuStor.errorMessages.confirm_password }}</span
                >
              </div>
            </div>
          </div>
        </div>

        <!-- Personal Info -->
        <div
          class="p-4 border border-slate-400 dark:border-slate-500 rounded-xl shadow-sm bg-white"
        >
          <h3 class="font-semibold mb-2">ព័ត៌មានផ្ទាល់ខ្លួន</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block mb-1 font-medium"
                >នាមខ្លួន <span class="text-red-500">*</span></label
              >
              <input
                v-model="autuStor.formData.first_name"
                type="text"
                placeholder="បញ្ចូលនាមខ្លួន"
                class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
              />
              <span v-if="autuStor.errorMessages.first_name" class="text-red-600 text-sm mt-1">{{
                autuStor.errorMessages.first_name
              }}</span>
            </div>
            <div>
              <label class="block mb-1 font-medium"
                >គោត្តនាម <span class="text-red-500">*</span></label
              >
              <input
                v-model="autuStor.formData.last_name"
                type="text"
                placeholder="បញ្ចូលគោត្តនាម"
                class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
              />
              <span v-if="autuStor.errorMessages.last_name" class="text-red-600 text-sm mt-1">{{
                autuStor.errorMessages.last_name
              }}</span>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="mt-4">
              <label class="block mb-1 font-medium">ឈ្មោះអ្នកប្រើប្រាស់</label>
              <input
                v-model="autuStor.formData.user_name"
                type="text"
                placeholder="បញ្ចូលឈ្មោះអ្នកប្រើប្រាស់"
                class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
              />
            </div>

            <div class="mt-4">
              <label class="block mb-1 font-medium"
                >ថ្ងៃ ខែ ឆ្នាំកំណើត <span class="text-red-500">*</span></label
              >
              <input
                v-model="autuStor.formData.date_of_birth"
                type="date"
                class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
              />
              <span v-if="autuStor.errorMessages.date_of_birth" class="text-red-600 text-sm mt-1">{{
                autuStor.errorMessages.date_of_birth
              }}</span>
            </div>
          </div>
          <div class="mt-4">
            <label class="block mb-1 font-medium">អាសយដ្ឋាន</label>
            <input
              v-model="autuStor.formData.address"
              type="text"
              placeholder="បញ្ចូលអាសយដ្ឋាន"
              class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
            />
          </div>
        </div>

        <!-- Contact Info -->
        <div
          class="p-4 border border-slate-400 dark:border-slate-500 rounded-xl shadow-sm bg-white"
        >
          <h3 class="font-semibold mb-2">ទំនាក់ទំនង</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block mb-1 font-medium"
                >ទូរស័ព្ទ <span class="text-red-500">*</span></label
              >
              <input
                v-model="autuStor.formData.phone"
                type="tel"
                placeholder="បញ្ចូលទូរស័ព្ទ"
                class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
              />
              <span v-if="autuStor.errorMessages.phone" class="text-red-600 text-sm mt-1">{{
                autuStor.errorMessages.phone
              }}</span>
            </div>
            <div>
              <label class="block mb-1 font-medium">ទូរស័ព្ទម្តាយឬឪពុក</label>
              <input
                v-model="autuStor.formData.phone_parent"
                type="tel"
                placeholder="បញ្ចូលទូរស័ព្ទម្តាយឬឪពុក"
                class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
              />
            </div>
          </div>
        </div>

        <!-- Academic Info -->
        <div
          class="p-4 border border-slate-400 dark:border-slate-500 rounded-xl shadow-sm bg-white"
        >
          <h3 class="font-semibold mb-2">ព័ត៌មានសិក្សា</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block mb-1 font-medium">កម្រិតសិក្សា</label>
              <select
                v-model="autuStor.formData.level"
                class="w-full px-3 py-2.5 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
              >
                <option value="" disabled>ជ្រើសរើសកម្រិតសិក្សា</option>
                <option value="High School">ថ្នាក់មធ្យមសិក្សា</option>
                <option value="Bachelor">បរិញ្ញាបត្រ</option>
                <option value="Master">បរិញ្ញាបត្ររង / មាស្ទែរ</option>
                <option value="PhD">បណ្ឌិត</option>
              </select>
            </div>

            <div>
              <label class="block mb-1 font-medium">ផ្នែក</label>
              <select
                v-model="autuStor.formData.major"
                class="w-full px-3 py-2.5 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
              >
                <option value="" disabled>ជ្រើសរើសផ្នែក</option>
                <option value="Computer Science">វិទ្យាសាស្ត្រកុំព្យូទ័រ</option>
                <option value="Electronics">អេឡិចត្រូនិច</option>
                <option value="Mechanical">យានយន្ត</option>
                <option value="Business">អាជីវសាស្ត្រ</option>
              </select>
            </div>
          </div>
          <div class="mt-4">
            <label class="block mb-1 font-medium">ឆ្នាំសិក្សា</label>
            <input
              v-model="autuStor.formData.year"
              type="number"
              placeholder="បញ្ចូលឆ្នាំសិក្សា"
              class="w-full px-3 py-2 border border-slate-400 rounded-lg focus:border-slate-200 focus:ring-2 focus:ring-green-500 focus:outline-slate-300"
            />
          </div>
        </div>

        <button
          type="submit"
          class="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
          :disabled="autuStor.isLoading"
        >
          <span
            v-if="autuStor.isLoading"
            class="mr-2 animate-spin border-3 border-white border-t-transparent rounded-full w-5 h-5"
          ></span>
          <span>{{ autuStor.isLoading ? 'កំពុងដាក់...' : 'ដាក់ពាក្យស្នាក់នៅ' }}</span>
        </button>

        <!-- Login Link -->
        <div class="mt-4 text-center">
          <p class="text-gray-600">
            មានគណនីរួចហើយ?
            <RouterLink
              to="/login"
              class="text-green-600 font-medium hover:underline hover:text-green-700 ml-1"
            >
              ចូលគណនី
            </RouterLink>
          </p>
        </div>
      </form>
    </div>
  </div>
</template>
