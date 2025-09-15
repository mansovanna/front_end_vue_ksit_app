<script setup lang="ts">
import Footer from '@/widgets/Footer.vue'
import StudentSideBar from '@/widgets/StudentSideBar.vue'
</script>

<template>
  <div class="w-full flex flex-row justify-end items-start font-Kantumruy font-medium">
    <!-- Block Headers -->
    <aside
      class="fixed left-0 max-lg:-left-full w-64 min-h-[88%] max-md:min-h-[76%] bg-white dark:bg-slate-800 dark:text-white p-4 overflow-y-auto flex flex-col justify-between"
    >
      <StudentSideBar />
      <!--  -->
    </aside>
    <!-- End Block Headers -->
    <div class="w-[calc(100%-10%)] max-lg:w-full ml-64 max-lg:ml-0">
      <slot class="basis-2/3">
        <!--  -->
      </slot>
      <footer>
        <Footer />
      </footer>
    </div>
  </div>
</template>
