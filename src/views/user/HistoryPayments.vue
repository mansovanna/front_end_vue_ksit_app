<script setup lang="ts">
import LayoutStudent from '@/layouts/LayoutStudent.vue'
import { Arror, View } from '@/stores/icons'
import { ref, computed } from 'vue'

// ទិន្នន័យប្រវត្តិការបង់ប្រាក់
interface Payment {
  id: number
  date: string
  method: string
  amount: string
  status: 'បានបង់' | 'កំពុងរង់ចាំ'
  admin?: {
    id: number
    first_name: string
    last_name: string
  }
}

const payments = ref<Payment[]>([
  {
    id: 1,
    date: '2025-01-10',
    method: 'ABA Bank',
    amount: '$150',
    status: 'បានបង់',
    admin: { id: 1, first_name: 'Admin', last_name: 'One' },
  },
  {
    id: 2,
    date: '2025-02-15',
    method: 'Wing',
    amount: '$120',
    status: 'កំពុងរង់ចាំ',
    admin: { id: 2, first_name: 'Admin', last_name: 'Two' },
  },
  { id: 3, date: '2025-03-05', method: 'Cash', amount: '$100', status: 'បានបង់' },
])

// QR Modal សម្រាប់បង់ប្រាក់
const showQR = ref(false)
const countdown = ref(0)
let qrTimer: number | null = null
let interval: number | null = null
const qrImage = 'https://www.sbilhbank.com.kh/wp-content/uploads/2022/10/bakong-201x300.png'

function createPayment() {
  showQR.value = true
  countdown.value = 240

  if (qrTimer) clearTimeout(qrTimer)
  if (interval) clearInterval(interval)

  qrTimer = window.setTimeout(() => {
    showQR.value = false
  }, 240000)

  interval = window.setInterval(() => {
    if (countdown.value > 0) countdown.value--
  }, 1000)
}

const countdownText = computed(() => {
  const m = Math.floor(countdown.value / 60)
  const s = countdown.value % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
})

function closeQR() {
  showQR.value = false
  if (qrTimer) clearTimeout(qrTimer)
  if (interval) clearInterval(interval)
}

// get to details
const viewGuests = (paymentId: number) => {
  console.log(paymentId)
}
</script>

<template>
  <LayoutStudent>
    <div
      class="w-full flex flex-col gap-4 p-4 font-Kantumruy min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors"
    >
      <div
        class="w-full p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow"
      >
        <div class="w-full flex justify-between items-center">
          <div class="flex justify-start items-center gap-2">
            <h2 class="text-xl text-gray-400">ប្រវត្តិការបង់ប្រាក់</h2>
            <component class="text-xl text-gray-400" :is="Arror" />
            <h2 class="text-xl text-gray-800 dark:text-gray-100">ការបង់ប្រាក់</h2>
          </div>
          <button
            @click="createPayment"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            បង់ប្រាក់តាម
          </button>
        </div>
        <hr class="w-full text-slate-400 my-4" />
        <p class="w-full text-slate-400">ប្រវត្តិការស្នាក់នៅរបស់សិស្សនិស្សិត</p>
      </div>

      <div
        class="rounded-xl border border-slate-200 dark:border-slate-700 shadow-md bg-white dark:bg-slate-800 overflow-clip"
      >
        <div class="overflow-x-auto text-nowrap">
          <table class="w-full text-sm text-left text-gray-600 dark:text-gray-300">
            <thead class="bg-green-800 text-white text-sm uppercase">
              <tr>
                <th class="px-6 py-3">#</th>
                <th class="px-6 py-3">កាលបរិច្ឆេទ</th>
                <th class="px-6 py-3">វិធីបង់</th>
                <th class="px-6 py-3">ចំនួនប្រាក់</th>
                <th class="px-6 py-3">ស្ថានភាព</th>
                <th class="px-6 py-3">អនុម័តដោយ</th>
                <th class="px-6 py-3 text-center">ព័ត៌មានលំអិត</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-700">
              <tr
                v-for="payment in payments"
                :key="payment.id"
                class="hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <td class="px-6 py-3 font-medium">{{ payment.id }}</td>
                <td class="px-6 py-3">{{ payment.date }}</td>
                <td class="px-6 py-3">{{ payment.method }}</td>
                <td class="px-6 py-3 font-semibold">{{ payment.amount }}</td>
                <td class="px-6 py-3">
                  <span
                    :class="[
                      'px-4 py-1 rounded-full text-xs font-semibold',
                      payment.status === 'បានបង់'
                        ? 'bg-green-500 text-white'
                        : 'bg-yellow-400 text-white',
                    ]"
                  >
                    {{ payment.status }}
                  </span>
                </td>
                <td class="px-6 py-3">
                  {{
                    payment.admin ? payment.admin.first_name + ' ' + payment.admin.last_name : '-'
                  }}
                </td>
                <td class="px-1 py-1 text-center">
                  <button
                    @click="viewGuests(payment.id)"
                    class="p-1.5 text-white cursor-pointer bg-blue-600 rounded-full hover:bg-blue-700 transition text-xs"
                  >
                    <component :is="View" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- QR Modal -->
      <div
        v-if="showQR"
        class="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4"
      >
        <div
          class="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-xs md:max-w-sm overflow-hidden transform transition-all animate-scaleIn"
        >
          <div class="bg-green-600 dark:bg-green-700 px-6 py-4 flex items-center justify-between">
            <h2 class="text-lg md:text-xl font-bold text-white">
              ស្កេន QR ដើម្បីបង់ប្រាក់តាម PayWay
            </h2>
            <button
              @click="closeQR"
              class="text-white hover:text-gray-200 transition rounded-full p-1"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <div class="p-6 text-center">
            <div class="inline-block relative">
              <img
                :src="qrImage"
                alt="QR Code"
                class="mx-auto w-full max-w-[300px] h-auto border-2 rounded-2xl shadow-lg"
              />
              <span
                class="absolute inset-0 rounded-2xl border-4 border-green-400/30 animate-pulseQR"
              ></span>
            </div>
            <p class="mt-3 text-sm text-gray-600 dark:text-gray-400">
              នឹងបិទដោយស្វ័យប្រវត្តិក្នុង
              <span class="font-semibold text-green-600 dark:text-green-400">{{
                countdownText
              }}</span>
              វិនាទី...
            </p>
            <button
              @click="closeQR"
              class="mt-6 w-full z-40 py-3 cursor-pointer rounded-xl bg-red-500 text-white font-semibold shadow hover:bg-red-600 transition"
            >
              បោះបង់
            </button>
          </div>
        </div>
      </div>
    </div>
  </LayoutStudent>
</template>

<style scoped>
@keyframes scaleIn {
  0% {
    transform: scale(0.8);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
.animate-scaleIn {
  animation: scaleIn 0.25s ease-out forwards;
}

@keyframes pulseQR {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}
.animate-pulseQR {
  animation: pulseQR 1.2s ease-in-out infinite;
}
</style>
