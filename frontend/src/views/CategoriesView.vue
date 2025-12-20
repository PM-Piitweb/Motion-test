<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../services/api'

const categories = ref([])
const searchQuery = ref('')

// ดึง categories จาก API
const fetchCategories = async () => {
  const res = await api.get('/categories')
  categories.value = res.data.data
}

// กรองตาม searchQuery
const filteredCategories = computed(() => {
  if (!searchQuery.value) return categories.value
  return categories.value.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

onMounted(fetchCategories)
</script>

<template>
  <h1>หมวดหมู่ทั้งหมด</h1>

  <div class="mb-4">
    <input v-model="searchQuery" placeholder="ค้นหาหมวดหมู่" />
  </div>

  <div class="grid grid-cols-3 gap-4">
    <div v-for="cat in filteredCategories" :key="cat._id" class="border p-4 cursor-pointer hover:shadow"
         @click="$router.push(`/category/${cat._id}`)">
      <h3 class="text-lg font-bold">{{ cat.name }}</h3>
      <p>สินค้าที่อยู่ในหมวดหมู่นี้: {{ cat.productCount || 0 }}</p>
    </div>
  </div>
</template>
