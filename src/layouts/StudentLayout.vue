<!-- StudentLayout.vue -->
<script setup lang="ts">
import StudentNavbar from '@/components/StudentNavbar.vue'
import StudentFooter from '@/components/StudentFooter.vue'
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <!-- Navbar -->
    <header class="w-full z-50">
      <StudentNavbar />
    </header>

    <!-- Main content -->
    <main class="flex-1 w-full bg-slate-200">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="w-full p-3 h-30 bg-black text-white">
      <StudentFooter />
    </footer>
  </div>
</template>
