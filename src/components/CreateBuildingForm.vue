<script setup lang="ts">
import { Close, Save } from '@/stores/icons'
import { reactive, ref } from 'vue'
import { useStoreBuilding } from '@/stores/building'

const buildingStore = useStoreBuilding()

interface BuildingModel {
  id?: number
  name: string
  gender: string
  total_room: number
  image: string
  createdAt?: string
}

const form = reactive<BuildingModel>({
  name: '',
  gender: '',
  total_room: 0,
  image: '',
})

const imagePreview = ref('')

function resetForm() {
  form.name = ''
  form.gender = ''
  form.total_room = 0
  form.image = ''
  imagePreview.value = ''
}

function submitForm() {
  // buildingStore.addBuilding({ ...form })
  resetForm()
  buildingStore.toggleCreateModal()
}

function handleImageChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) {
    form.image = URL.createObjectURL(file)
    imagePreview.value = form.image
  }
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/30 font-Kantumruy">
    <div @click="buildingStore.toggleCreateModal()" class="absolute inset-0"></div>

    <div
      class="relative bg-white rounded-lg shadow-2xl border border-slate-300 w-11/12 sm:w-3/4 md:w-2/3 lg:w-1/2 p-4 max-h-[90vh] overflow-y-auto"
      @click.stop
    >
      <div class="flex justify-between items-center mb-2">
        <h1 class="text-xl font-semibold">បង្កើតអាគារ</h1>
        <button
          @click="buildingStore.toggleCreateModal()"
          class="bg-red-500 hover:bg-red-400 text-white rounded-full p-2 flex items-center justify-center"
        >
          <component :is="Close" />
        </button>
      </div>

      <hr class="border-slate-300 mb-4" />

      <form @submit.prevent="submitForm" class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="sm:col-span-2">
            <label for="name">ឈ្មោះអាគារ</label>
            <input
              id="name"
              type="text"
              v-model="form.name"
              class="w-full p-3 border border-slate-200 rounded-md mt-1"
            />
          </div>

          <div>
            <label for="gender">ភេទ</label>
            <select
              id="gender"
              v-model="form.gender"
              class="w-full p-3 border border-slate-200 rounded-md mt-1"
            >
              <option value="">-- ជ្រើសរើស --</option>
              <option value="male">ប្រុស</option>
              <option value="female">ស្រី</option>
            </select>
          </div>

          <div>
            <label for="total_room">ចំនួនបន្ទប់</label>
            <input
              id="total_room"
              type="number"
              v-model="form.total_room"
              class="w-full p-3 border border-slate-200 rounded-md mt-1"
            />
          </div>

          <div class="sm:col-span-2">
            <label for="image">រូបភាព</label>
            <input
              type="file"
              accept="image/*"
              @change="handleImageChange"
              class="w-full p-2 border border-slate-200 rounded-md mt-1"
            />
            <img
              v-if="imagePreview"
              :src="imagePreview"
              class="mt-2 w-32 h-32 object-cover rounded-md"
            />
          </div>
        </div>

        <div class="flex justify-end mt-4 gap-2">
          <button
            type="button"
            @click="buildingStore.toggleCreateModal()"
            class="px-4 py-2 bg-gray-400 hover:bg-gray-300 text-white rounded-md"
          >
            បិទ
          </button>

          <button
            type="submit"
            class="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-md"
          >
            <component :is="Save" />
            <span>រក្សាទុក</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
