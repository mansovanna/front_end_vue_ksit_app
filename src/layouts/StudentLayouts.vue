<script setup lang="ts">
import Footer from '@/widgets/Footer.vue'
import Header from '@/widgets/Header.vue'
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="w-full max-h-screen dark:bg-dark bg-slate-200 flex flex-col overflow-y-auto relative">
    <!-- Header -->
    <Header class="sticky top-0 left-0 z-50" />

    <!-- Content -->
    <main class="w-full flex-1">
      <RouterView />
    </main>

    <!-- Footer (always at bottom) -->
    <!-- show  -->
    <footer v-if="route.name === 'student-home' || route.name === 'student-policy'" class="mt-auto">
      <Footer />
    </footer>
  </div>
</template>
