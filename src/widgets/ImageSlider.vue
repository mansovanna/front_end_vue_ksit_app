<script setup lang="ts">
import { Arror } from '@/stores/icons'
import { ref, onMounted, onBeforeUnmount } from 'vue'

const pages_image = ref([
  'https://ksit.edu.kh/wp-content/uploads/2025/06/IMG_4149-1200x600.jpg',
  'https://ksit.edu.kh/wp-content/uploads/2025/06/photo_2025-06-11_16-45-53-1200x600.jpg',
  'https://ksit.edu.kh/wp-content/uploads/2025/06/photo_2025-06-11_16-43-48-1200x600.jpg',
  'https://ksit.edu.kh/wp-content/uploads/2025/06/photo_2025-06-11_16-46-22-1200x600.jpg',
  'https://ksit.edu.kh/wp-content/uploads/2025/06/IMG_2037-scaled-1200x600.jpg',
])

const slider = ref<HTMLDivElement | null>(null)
let autoSlide: number | undefined
const currentIndex = ref(0)

function updateIndex() {
  if (!slider.value) return
  const width = slider.value.clientWidth
  currentIndex.value = Math.round(slider.value.scrollLeft / width)
}

function scrollNext() {
  if (slider.value) {
    const width = slider.value.clientWidth
    slider.value.scrollBy({ left: width, behavior: 'smooth' })

    if (slider.value.scrollLeft + width >= slider.value.scrollWidth) {
      setTimeout(() => {
        slider.value?.scrollTo({ left: 0, behavior: 'smooth' })
        currentIndex.value = 0
      }, 600)
    } else {
      currentIndex.value = (currentIndex.value + 1) % pages_image.value.length
    }
  }
}

function scrollPrev() {
  if (slider.value) {
    const width = slider.value.clientWidth
    slider.value.scrollBy({ left: -width, behavior: 'smooth' })
    currentIndex.value =
      (currentIndex.value - 1 + pages_image.value.length) % pages_image.value.length
  }
}

function goToSlide(index: number) {
  if (slider.value) {
    const width = slider.value.clientWidth
    slider.value.scrollTo({ left: width * index, behavior: 'smooth' })
    currentIndex.value = index
  }
}

// Auto-slide every 4s
onMounted(() => {
  autoSlide = window.setInterval(scrollNext, 4000)

  const el = slider.value
  if (!el) return

  let isDown = false
  let startX = 0
  let scrollLeft = 0

  const start = (e: MouseEvent | TouchEvent) => {
    if (e instanceof MouseEvent && e.button !== 0 && e.button !== 2) return
    isDown = true
    startX = 'touches' in e ? e.touches[0].pageX : e.pageX
    scrollLeft = el.scrollLeft
    el.classList.add('cursor-grabbing')
    e.preventDefault()
  }

  const move = (e: MouseEvent | TouchEvent) => {
    if (!isDown) return
    const x = 'touches' in e ? e.touches[0].pageX : e.pageX
    const walk = startX - x
    el.scrollLeft = scrollLeft + walk
  }

  const end = () => {
    isDown = false
    el.classList.remove('cursor-grabbing')
    updateIndex()
  }

  el.addEventListener('mousedown', start)
  el.addEventListener('mousemove', move)
  el.addEventListener('mouseup', end)
  el.addEventListener('mouseleave', end)

  el.addEventListener('touchstart', start)
  el.addEventListener('touchmove', move)
  el.addEventListener('touchend', end)

  el.addEventListener('contextmenu', (e) => e.preventDefault())
})

onBeforeUnmount(() => {
  if (autoSlide) clearInterval(autoSlide)
})
</script>

<template>
  <div class="relative w-full">
    <!-- Slider -->
    <div
      ref="slider"
      class="border flex gap-3 overflow-x-auto set-scrollbar-hide snap-x snap-mandatory rounded-lg border-slate-100 scroll-smooth cursor-grab"
    >
      <div v-for="(value, index) in pages_image" :key="index" class="snap-center shrink-0 w-full">
        <img
          class="w-full h-[500px] max-md:h-50 object-cover rounded-lg"
          :src="value"
          alt="Slide"
        />
      </div>
    </div>

    <!-- Prev -->
    <button
      @click="scrollPrev"
      class="absolute top-1/2 left-6 cursor-pointer -translate-y-1/2 bg-green-500/50 hover:bg-black/70 rotate-180 text-white w-10 h-10 flex justify-center items-center rounded-full"
    >
      <component :is="Arror" />
    </button>

    <!-- Next -->
    <button
      @click="scrollNext"
      class="absolute top-1/2 right-6 cursor-pointer -translate-y-1/2 bg-green-500/50 hover:bg-black/70 text-white w-10 h-10 flex justify-center items-center rounded-full"
    >
      <component :is="Arror" />
    </button>

    <!-- Circle indicators -->
    <div class="flex flex-row items-center gap-2 absolute bottom-2 w-full justify-center">
      <button
        v-for="(value, i) in pages_image"
        :key="i"
        @click="goToSlide(i)"
        :class="[
          'w-3 h-3 rounded-full transition cursor-pointer',
          i === currentIndex ? 'bg-green-500' : 'bg-slate-300',
        ]"
      ></button>
    </div>
  </div>
</template>
