<script setup lang="ts">
import { Close, Save } from '@/stores/icons'
import { useStaffStore } from '@/stores/staff'

const staffStore = useStaffStore()

function submitForm() {
  //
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
        class="max-w-[40rem] w-full h-auto p-4 bg-white dark:bg-slate-950 shadow-2xl border border-slate-300 rounded-md absolute"
        @click.stop
      >
        <div class="w-full flex justify-between items-center">
          <h1 class="text-xl">Payment Details</h1>
          <button
            @click="staffStore.setModuleCreate"
            class="size-8 rounded-full cursor-pointer bg-red-500 hover:bg-red-400 active:bg-red-500 flex justify-center items-center text-white"
          >
            <component :is="Close" />
          </button>
        </div>

        <hr class="text-slate-300 my-2" />

        <form @submit.prevent="submitForm">
          <!--  -->
          <div class="w-full grid grid-cols-2 max-md:grid-cols-1 justify-start items-start gap-4">
            <img src="../assets/images/invoice.jpg" alt="Error" class="w-full" />
            <!-- --------------------------- -->
            <div class="flex flex-col gap-1 w-full">
              <div>
                <label class="text-sm text-slate-400" for="student_id">Student ID (ID Card)</label>
                <input
                  type="text"
                  class="w-full px-3 py-2 border rounded-md border-slate-300 bg-slate-50 outline-0"
                  value="11002233"
                  readonly
                />
              </div>
              <!-- ------------------- -->
              <div>
                <label class="text-sm text-slate-400" for="user_name">Student Name</label>
                <input
                  type="text"
                  class="w-full px-3 py-2 border rounded-md border-slate-300 bg-slate-50 outline-0"
                  value="Sovanna Dara"
                  readonly
                />
              </div>
              <!-- ------------------- -->
              <div>
                <label class="text-sm text-slate-400" for="pay_at">Pay At</label>
                <input
                  type="date"
                  id="pay_at"
                  class="w-full px-3 py-2 border rounded-md border-slate-300 bg-slate-50 outline-0"
                  value="2025-03-02"
                  readonly
                />
              </div>

              <!-- -------------------------- -->
              <div>
                <label class="text-sm text-slate-400" for="user_name">Ammount</label>
                <input
                  type="number"
                  class="w-full px-3 py-2 border rounded-md border-slate-300 bg-slate-50 focus:outline-blue-300 focus:ring-4 focus:ring-blue-200"
                  value="120000"
                />
              </div>
              <!-- ------------------------------ -->
              <div>
                <label class="text-sm text-slate-400" for="user_name">Status</label>
                <select
                  name="status"
                  id="status"
                  class="w-full px-3 py-2.5 border rounded-md border-slate-300 bg-slate-50 focus:outline-blue-300 focus:ring-4 focus:ring-blue-200"
                >
                  <option value="pending">Pending</option>
                  <option value="unpaid">Unpaid</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
            </div>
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
