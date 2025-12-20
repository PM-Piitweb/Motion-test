<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

// state
const products = ref([])
const categories = ref([])

// filter
const searchQuery = ref('')
const selectedCategory = ref('')

// router
const router = useRouter()

// fetch data
const fetchCategories = async () => {
  const res = await api.get('/categories')
  categories.value = res.data.data
}

const fetchProducts = async () => {
  const res = await api.get('/products')
  products.value = res.data.data
}

onMounted(() => {
  fetchCategories()
  fetchProducts()
})

// filtered products
const filteredProducts = computed(() => {
  return products.value.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesCategory = selectedCategory.value === '' || p.categoryId._id === selectedCategory.value
    return matchesSearch && matchesCategory
  })
})

// go to detail page
const goToDetail = (id) => {
  router.push(`/products/${id}`)
}
</script>

<template>
  <div class="p-4 md:p-8 space-y-6">

    <!-- Page Title -->
    <h1 class="text-3xl md:text-4xl font-bold text-gray-800">All Products</h1>

    <!-- Filters -->
    <div class="flex flex-col md:flex-row gap-3 md:items-center">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search products..."
        class="border rounded-md p-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <select
        v-model="selectedCategory"
        class="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="">All Categories</option>
        <option v-for="cat in categories" :key="cat._id" :value="cat._id">{{ cat.name }}</option>
      </select>
    </div>

    <!-- Products Grid -->
    <div v-if="filteredProducts.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    <div
        v-for="prod in filteredProducts"
        :key="prod._id"
        class="bg-white border rounded-lg shadow hover:shadow-lg transition cursor-pointer flex flex-col h-full p-4"
        @click="goToDetail(prod._id)"
    >
        <h3 class="font-semibold text-lg mb-2 text-gray-800">{{ prod.name }}</h3>
        <p class="text-gray-600 mb-2">{{ prod.price }} ฿</p>
        <p class="text-sm text-gray-500 mt-auto">{{ prod.categoryId?.name || 'No Category' }}</p>
    </div>
    </div>

    <!-- No Products Message -->
     <div v-else class="text-center text-gray-500 mt-6">
      No products found.
    </div>


  </div>
</template>
