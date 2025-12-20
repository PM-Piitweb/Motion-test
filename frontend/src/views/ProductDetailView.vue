<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'

const route = useRoute()
const router = useRouter()
const product = ref(null)
const loading = ref(true)

const fetchProduct = async () => {
  const id = route.params.id
  try {
    const res = await api.get(`/product/${id}`)
    product.value = res.data
  } finally {
    loading.value = false
  }
}

onMounted(fetchProduct)

const goBack = () => router.back()
</script>

<template>
  <div class="p-4 md:p-8">

    <!-- Back button -->
    <button
      @click="goBack"
      class="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-4"
    >
      <!-- ใช้ไอคอนลูกศร <- -->
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
           viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M15 19l-7-7 7-7" />
      </svg>
      Back
    </button>

    <div v-if="loading" class="text-center text-gray-500 text-lg">
      Loading product details...
    </div>

    <div v-else-if="product" class="max-w-4xl mx-auto bg-white rounded-lg shadow p-6 md:p-10 space-y-6">

      <!-- Product Name -->
      <h1 class="text-3xl md:text-4xl font-bold text-gray-800">{{ product.name }}</h1>

      <!-- Price and Category -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-gray-600">
        <p class="text-lg"><span class="font-semibold">Price:</span> {{ product.price }} ฿</p>
        <p class="text-lg"><span class="font-semibold">Category:</span> {{ product.categoryId?.name || 'N/A' }}</p>
      </div>

      <!-- Created At -->
      <p class="text-gray-500 text-sm">
        <span class="font-semibold">Created at:</span> {{ new Date(product.createdAt).toLocaleString() }}
      </p>

      <!-- Description -->
      <div v-if="product.description" class="text-gray-700">
        <h2 class="text-xl font-semibold mb-2">Description</h2>
        <p>{{ product.description }}</p>
      </div>

      <!-- Image (if available) -->
      <div v-if="product.image" class="mt-4">
        <img
          :src="product.image"
          alt="Product Image"
          class="w-full max-h-96 object-cover rounded-lg shadow"
        />
      </div>

    </div>

    <div v-else class="text-center text-red-500 text-lg">
      Product not found.
    </div>
  </div>
</template>
