<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const sidebarOpen = ref(false)

// tabs
const tabs = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'Categories', path: '/categories' },
  { name: 'Create Product', path: '/product/create' },
  { name: 'Table', path: '/table' },
]

const navigate = (path) => {
  router.push(path)
  sidebarOpen.value = false // ปิด mobile menu หลังคลิก
}
</script>

<template>
  <div class="flex flex-col md:flex-row h-screen">
    <!-- Desktop Sidebar -->
    <div class="hidden md:flex w-1/5 bg-gray-800 text-white flex-col">
      <div class="p-4 text-xl font-bold border-b border-gray-700">Thanat Leeruengkij</div>
      <nav class="flex-1">
        <ul>
          <li
            v-for="tab in tabs"
            :key="tab.name"
            @click="navigate(tab.path)"
            :class="[
              'cursor-pointer p-4 hover:bg-gray-700 transition-colors',
              route.path === tab.path ? 'bg-gray-700 font-semibold' : ''
            ]"
          >
            {{ tab.name }}
          </li>
        </ul>
      </nav>
    </div>

    <!-- Mobile Top Bar -->
    <div class="md:hidden flex items-center justify-between bg-gray-800 text-white p-4">
      <button @click="sidebarOpen = !sidebarOpen">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none"
          viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <span class="font-bold">Thanat Leeruengkij</span>
    </div>

    <!-- Mobile Sidebar Dropdown -->
    <transition name="fade">
      <div v-if="sidebarOpen" class="md:hidden absolute top-12 left-0 w-full bg-gray-800 text-white z-50">
        <ul>
          <li
            v-for="tab in tabs"
            :key="tab.name"
            @click="navigate(tab.path)"
            :class="[
              'cursor-pointer p-4 hover:bg-gray-700 transition-colors',
              route.path === tab.path ? 'bg-gray-700 font-semibold' : ''
            ]"
          >
            {{ tab.name }}
          </li>
        </ul>
      </div>
    </transition>

    <!-- Main Content -->
    <div class="flex-1 p-6 bg-gray-100 overflow-auto">
      <router-view />
    </div>
  </div>
</template>

<style>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
