<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const categories = ref([])
const newCategory = ref('')

const fetchCategories = async () => {
  const res = await api.get('/categories')
  categories.value = res.data.data
}

const addCategory = async () => {
  if (!newCategory.value) return alert('กรอกชื่อก่อน')
  await api.post('/category', { name: newCategory.value })
  newCategory.value = ''
  fetchCategories()
}

const deleteCategory = async (id) => {
  if (confirm('ลบจริงหรือไม่?')) {
    await api.delete(`/category/${id}`)
    fetchCategories()
  }
}

onMounted(() => fetchCategories())
</script>

<template>
  <h2>Category List</h2>
  <input v-model="newCategory" placeholder="New category" />
  <button @click="addCategory">Add</button>

  <ul>
    <li v-for="cat in categories" :key="cat._id">
      {{ cat.name }}
      <button @click="deleteCategory(cat._id)">Delete</button>
    </li>
  </ul>
</template>
