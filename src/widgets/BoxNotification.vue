<script setup lang="ts">
import { Announcement, Date, Time } from '@/stores/icons'
</script>

<template>
  <div class="w-full h-full flex flex-col">
    <!-- Header -->
    <div class="w-full flex justify-between items-center gap-2.5 mb-2">
      <div class="flex items-center gap-2 dark:text-white font-Kantumruy">
        <component :is="Announcement" class="w-5 h-5" />
        <h1 class="text-lg font-bold">សេចក្ដីជូនដំណឹង</h1>
      </div>
      <button class="text-blue-500 hover:underline transition duration-200 cursor-pointer text-sm">
        See More
      </button>
    </div>

    <hr class="my-2 border-slate-200 dark:border-slate-700" />

    <!-- Content + Footer wrapper -->
    <div class="flex flex-col flex-1 justify-between">
      <!-- Content -->
      <div class="font-Kantumruy dark:text-white">
        <h2 class="font-medium text-lg mb-1">សេចក្ដីជូនដំណឹង អំពីការចុះឈ្មោះស្នាក់នៅ</h2>
        <p class="text-slate-700 dark:text-slate-300 mb-2 line-clamp-14">
          សេចក្ដីជូនដំណឹង​ សូមជម្រាបជូននិស្សិតដល់និស្សិទាំងអស់ឱ្យបានជ្រាប់ជាដំណឹងថា
          យើងនឹងមានការផ្លាស់ប្ដូរនៅការបរិច្ឆេទ ការដាក់ពាក្យស្នាក់នៅវិញ យើងនឹងលើទៅថ្ងៃផ្សេងវិញ
          យើងនឹងជម្លោះជូនម្ដងទៀតនៅពេលក្រោយ សូមអគុណ! សេចក្ដីជូនដំណឹង​
          សូមជម្រាបជូននិស្សិតដល់និស្សិទាំងអស់ឱ្យបានជ្រាប់ជាដំណឹងថា
          យើងនឹងមានការផ្លាស់ប្ដូរនៅការបរិច្ឆេទ ការដាក់ពាក្យស្នាក់នៅវិញ យើងនឹងលើទៅថ្ងៃផ្សេងវិញ
          យើងនឹងជម្លោះជូនម្ដងទៀតនៅពេលក្រោយ សូមអគុណ! សេចក្ដីជូនដំណឹង​
          សូមជម្រាបជូននិស្សិតដល់និស្សិទាំងអស់ឱ្យបានជ្រាប់ជាដំណឹងថា
          យើងនឹងមានការផ្លាស់ប្ដូរនៅការបរិច្ឆេទ ការដាក់ពាក្យស្នាក់នៅវិញ យើងនឹងលើទៅថ្ងៃផ្សេងវិញ
          យើងនឹងជម្លោះជូនម្ដងទៀតនៅពេលក្រោយ សូមអគុណ! សេចក្ដីជូនដំណឹង​
          សូមជម្រាបជូននិស្សិតដល់និស្សិទាំងអស់ឱ្យបានជ្រាប់ជាដំណឹងថា
          យើងនឹងមានការផ្លាស់ប្ដូរនៅការបរិច្ឆេទ ការដាក់ពាក្យស្នាក់នៅវិញ យើងនឹងលើទៅថ្ងៃផ្សេងវិញ
          យើងនឹងជម្លោះជូនម្ដងទៀតនៅពេលក្រោយ សូមអគុណ! សេចក្ដីជូនដំណឹង​
          សូមជម្រាបជូននិស្សិតដល់និស្សិទាំងអស់ឱ្យបានជ្រាប់ជាដំណឹងថា
          យើងនឹងមានការផ្លាស់ប្ដូរនៅការបរិច្ឆេទ ការដាក់ពាក្យស្នាក់នៅវិញ យើងនឹងលើទៅថ្ងៃផ្សេងវិញ
          យើងនឹងជម្លោះជូនម្ដងទៀតនៅពេលក្រោយ សូមអគុណ! សេចក្ដីជូនដំណឹង​
          សូមជម្រាបជូននិស្សិតដល់និស្សិទាំងអស់ឱ្យបានជ្រាប់ជាដំណឹងថា
          យើងនឹងមានការផ្លាស់ប្ដូរនៅការបរិច្ឆេទ ការដាក់ពាក្យស្នាក់នៅវិញ យើងនឹងលើទៅថ្ងៃផ្សេងវិញ
          យើងនឹងជម្លោះជូនម្ដងទៀតនៅពេលក្រោយ សូមអគុណ!
        </p>
      </div>

      <!-- Footer: Time & Date -->
      <div class="w-full flex justify-between items-center mt-1">
        <div class="flex gap-4 text-sm text-slate-600 dark:text-slate-400">
          <div class="flex items-center gap-1 font-medium font-asap">
            <component :is="Time" class="w-4 h-4" />
            <span>10:10 AM</span>
          </div>
          <div class="flex items-center gap-1 font-medium font-asap">
            <component :is="Date" class="w-4 h-4" />
            <span>30-Jun-2025</span>
          </div>
        </div>

        <button
          class="text-blue-600 hover:underline transition duration-200 font-Kantumruy text-sm cursor-pointer"
        >
          Read More
        </button>
      </div>
    </div>
  </div>
</template>
