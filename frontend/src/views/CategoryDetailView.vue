<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'

const route = useRoute()
const router = useRouter()

const category = ref(null)
const products = ref([])

// Fetch category and its products
const fetchCategory = async () => {
  const res = await api.get(`/category/${route.params.id}`)
  category.value = res.data
  if (category.value.products) {
    products.value = category.value.products
  }
}

onMounted(fetchCategory)

// Back handler
const goBack = () => router.back()

// Go to product detail
const goToProduct = (id) => {
  router.push(`/products/${id}`)
}
</script>

<template>
  <div class="p-4 md:p-8">

    <!-- Back Button -->
    <button
      @click="goBack"
      class="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
           viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M15 19l-7-7 7-7" />
      </svg>
      Back
    </button>

    <!-- Category Info -->
        <div v-if="category" class="space-y-4 mt-5">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-800">{{ category.name }}</h1>
        <p class="text-gray-500">{{ products.length }} product{{ products.length !== 1 ? 's' : '' }}</p>

        <!-- Products List -->
        <h2 class="text-xl font-semibold text-gray-700 mt-6">Products in this category</h2>
        
        <div v-if="products.length" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-4">
            <div
            v-for="prod in products"
            :key="prod._id"
            class="bg-white border rounded-lg p-4 shadow hover:shadow-lg cursor-pointer transition"
            @click="goToProduct(prod._id)"
            >
            <h3 class="text-lg font-semibold text-gray-800">{{ prod.name }}</h3>
            <p class="text-gray-600 mt-1">{{ prod.price }} ฿</p>
            </div>
        </div>

        <div v-else class="text-gray-500 mt-4">
            No products in this category.
        </div>
    </div>


    <div v-else class="text-gray-500">
      Loading...
    </div>
  </div>
</template>
