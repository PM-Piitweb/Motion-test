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
  <h1>สินค้าทั้งหมด</h1>
  
  <div class="mb-4 flex gap-2">
    <input v-model="searchQuery" placeholder="ค้นหาสินค้า" class="border p-1" />
    <select v-model="selectedCategory" class="border p-1">
      <option value="">All Categories</option>
      <option v-for="cat in categories" :key="cat._id" :value="cat._id">{{ cat.name }}</option>
    </select>
  </div>

  <div class="grid grid-cols-3 gap-4">
    <div
      v-for="prod in filteredProducts"
      :key="prod._id"
      class="border p-2 cursor-pointer hover:bg-gray-100"
      @click="goToDetail(prod._id)"
    >
      <h3 class="font-bold">{{ prod.name }}</h3>
      <p>{{ prod.price }} ฿</p>
      <p>{{ prod.categoryId.name }}</p>
    </div>
  </div>
</template>
