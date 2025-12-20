<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../services/api'
import { useRouter } from 'vue-router'

const categories = ref([])
const searchQuery = ref('')
const router = useRouter()

// Fetch categories
const fetchCategories = async () => {
  const res = await api.get('/categories')
  categories.value = res.data.data.map(cat => ({
    ...cat,
    productCount: cat.productCount ?? 0
  }))
}

// Filter categories by search
const filteredCategories = computed(() => {
  if (!searchQuery.value) return categories.value
  return categories.value.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

onMounted(fetchCategories)

const goToCategory = (cat) => router.push(`/category/${cat._id}`)
</script>

<template>
  <div class="p-4 md:p-8 space-y-6">

    <!-- Page Title -->
    <h1 class="text-3xl md:text-4xl font-bold text-gray-800">All Categories</h1>

    <!-- Search Bar -->
    <div class="mb-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search categories..."
        class="w-full md:w-1/2 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <!-- Categories Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div
        v-for="cat in filteredCategories"
        :key="cat._id"
        class="bg-white border rounded-lg p-4 shadow hover:shadow-lg transition cursor-pointer flex flex-col justify-between"
        @click="goToCategory(cat)"
      >
        <h3 class="text-xl font-semibold text-gray-800">{{ cat.name }}</h3>
        <p class="text-gray-500 mt-2 text-sm">
          {{ cat.productCount }} products
        </p>
      </div>
    </div>

    <div v-if="filteredCategories.length === 0" class="text-center text-gray-500 mt-6">
      No categories found.
    </div>

  </div>
</template>
