<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
// Simulated static API data
const pages = [
  {
    title: 'Policy Document – Page 1',
    content: 'This is the first page of the policy document. It will be printed on A4 format.',
  },
  {
    title: 'Policy Document – Page 2',
    content: 'This is the second page of the policy document. You can continue your content here.',
  },
  {
    title: 'Policy Document – Page 3',
    content: 'This is the third page of the policy document. Add more text or tables here.',
  },
  {
    title: 'Policy Document – Page 4',
    content: 'This is the fourth page of the policy document. End of the test print.',
  },
]

function printNow() {
  window.print()
}
</script>

<template>
  <div class="px-2">
    <!-- Toolbar (not printed) -->
    <div class="no-print flex justify-end gap-2 my-4">
      <button
        @click="printNow"
        class="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 shadow-sm"
      >
        🖨️ Print
      </button>
    </div>

    <!-- Pages -->
    <section
      v-for="(page, index) in pages"
      :key="index"
      class="bg-white text-slate-900 w-full md:w-[210mm] min-h-[297mm] mx-auto mb-6 shadow-lg px-4 sm:px-6 md:px-[16mm] py-6 md:py-[20mm] flex flex-col justify-between rounded-lg"
    >
      <!-- Header -->
      <header class="flex justify-between text-slate-600 text-xs mb-6">
        <span class="font-bold tracking-wide">Policy App</span>
        <div class="flex flex-col items-end">
          <span>{{ new Date().toLocaleDateString() }}</span>
          <span>{{ new Date().toLocaleTimeString() }}</span>
        </div>
      </header>

      <!-- Content -->
      <main class="flex-1 text-sm sm:text-base md:text-[12pt] leading-relaxed">
        <h1 class="text-lg sm:text-xl font-semibold mb-2">{{ page.title }}</h1>
        <p class="mb-4">{{ page.content }}</p>
      </main>

      <!-- Footer -->
      <footer class="flex justify-end text-slate-500 text-xs mt-6">
        Page {{ index + 1 }} of {{ pages.length }}
      </footer>
    </section>
  </div>
</template>

<style>
@page {
  size: A4;
  margin: 15mm;
}

@media print {
  html,
  body {
    background: white !important;
  }
  .no-print {
    display: none !important;
  }
  section {
    box-shadow: none !important;
    border-radius: 0 !important;
    width: auto !important;
    min-height: auto !important;
    margin: 0 !important;
    page-break-after: always;
  }
  section:last-child {
    page-break-after: auto;
  }
}
</style>
