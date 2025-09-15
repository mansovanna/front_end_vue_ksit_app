<script setup lang="ts">
import { Arror, Delete, Edit, Search, View } from '@/stores/icons'
import { useRoute, useRouter } from 'vue-router'
import Loading from '@/widgets/Loading.vue'
import { onMounted } from 'vue'
import { useStoreBuilding } from '@/stores/building'
import CreateBuildingForm from '@/components/CreateBuildingForm.vue'
import UpdateBuildingForm from '@/components/UpdateBuildingForm.vue'

//------------------
const route = useRoute()
const router = useRouter()
const buildingStore = useStoreBuilding()

const viewFunction = (id: number) => {
  if (!id) {
    console.warn('Missing ID for navigation.')
    return
  }

  router.push({ name: 'building-detail', params: { id } })
}

onMounted(() => {
  buildingStore.getBuildingAll()
})
</script>

<template>
  <CreateBuildingForm v-if="buildingStore.moduleFormCreate" />
  <UpdateBuildingForm v-if="false" />
  <div class="w-full flex flex-col gap-3 dark:text-white">
    <div
      class="w-full p-4 border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <div class="w-full flex justify-between items-center">
        <div class="flex flex-row justify-start items-center">
          <router-link :to="{ name: 'dashboard' }" class="text-slate-400">ទំព័រដើម</router-link>
          <component :is="Arror" class="size-5"></component>
          <p class="capitalize">{{ route.name }}</p>
        </div>

        <!-- ប៊ូតុងបន្ថែមស្ថានទី -->
        <button
          @click="buildingStore.toggleCreateModal"
          class="px-[16px] py-[10px] bg-blue-500 rounded-lg cursor-pointer font-Kantumruy text-white"
        >
          + បន្ថែមស្ថានទី
        </button>
      </div>
      <hr class="text-slate-300" />
      <div>
        <div class="relative">
          <input
            type="text"
            class="w-full p-3 pl-12 border border-slate-400 rounded-md focus:outline-blue-400 focus:ring-4 focus:ring-blue-200"
            placeholder="ស្វែងរក..."
          />
          <div
            class="absolute top-0 left-0 bottom-0 p-3 flex justify-center items-center text-slate-500"
          >
            <component :is="Search"></component>
          </div>
        </div>
      </div>
    </div>

    <!-- ------------------------------------------- -->
    <div
      v-if="buildingStore.isLoading"
      class="w-full overflow-x-auto text-nowrap border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <Loading />
    </div>
    <!-- <div
      v-else-if="staffStore.staff_list.length <= 0"
      class="w-full overflow-x-auto text-nowrap border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <p>មិនមានទិន្នន័យ</p>
    </div> -->

    <div
      v-else
      class="w-full border overflow-clip border-slate-300 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <div class="w-full overflow-x-auto text-nowrap flex flex-col gap-2">
        <!--  -->
        <table class="min-w-full table-auto border-collapse text-left">
          <thead class="bg-sky-700 text-white dark:text-gray-200">
            <tr>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">លេខរៀង</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ឈ្មោះស្ថានទី</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ភេទ</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                ចំនួនបន្ទប់សរុប
              </th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                សកម្មភាព
              </th>
            </tr>
          </thead>
          <tbody
            class="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 border-slate-200"
          >
            <!-- Table rows go here -->

            <tr v-for="(item, index) in buildingStore.building_lists" :key="index">
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">
                {{ index + 1 }}
              </td>
              <td
                class="capitalize px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy"
              >
                {{ item.name }}
              </td>

              <td
                class="capitalize px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy"
              >
                {{ item.gender }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                {{ item.total_room }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                <div class="flex justify-center items-center gap-2">
                  <button
                    @click="viewFunction(item.id)"
                    class="text-white bg-amber-400 hover:bg-amber-300 rounded-md p-0.5 cursor-pointer"
                    title="មើលព័ត៌មាន"
                  >
                    <component :is="View" class="size-6"></component>
                  </button>
                  <button
                    class="text-white bg-blue-500 hover:bg-blue-400 rounded-md p-0.5 cursor-pointer"
                    title="កែប្រែ"
                  >
                    <component :is="Edit" class="size-6"></component>
                  </button>
                  <button
                    class="text-white bg-red-500 hover:bg-red-400 rounded-md p-0.5 cursor-pointer"
                    title="លុប"
                  >
                    <component :is="Delete" class="size-6"></component>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- Block Pagination -->
      <div class="w-full p-3 pt-1 flex justify-end items-center gap-1 mt-2">
        <!-- Prev -->
        <button
          class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md rotate-180 cursor-pointer"
          title="ថយក្រោយ"
        >
          <component :is="Arror"></component>
        </button>

        <!-- Pages -->
        <button
          v-for="page in [1, 2, 3]"
          :key="page"
          class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md cursor-pointer"
        >
          <span class="font-Kantumruy">{{ page }}</span>
        </button>

        <!-- Next -->
        <button
          class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md cursor-pointer"
          title="បន្ទាប់"
        >
          <component :is="Arror"></component>
        </button>
      </div>
    </div>
  </div>
</template>
