<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="w-full flex flex-col justify-center items-center gap-2 py-6">
    <svg
      class="animate-spin h-6 w-6 text-blue-600"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      ></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
    </svg>
    <div class="flex justify-start items-end gap-0.5">
      <span class="text-gray-600 font-kantumruy-pro font-medium">Loading</span>
      <div class="flex gap-0.5 pb-1.5">
        <div class="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
        <div
          class="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.2s]"
        ></div>
        <div
          class="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.4s]"
        ></div>
      </div>
    </div>
  </div>
</template>

<!-- eslint-disable vue/multi-word-component-names
<template>
  <div class="w-full flex justify-center items-center gap-2 py-6">
    <div class="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
    <div class="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.2s]"></div>
    <div class="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.4s]"></div>
    <span class="text-gray-600 ml-2">Loading...</span>
  </div>
</template> -->
