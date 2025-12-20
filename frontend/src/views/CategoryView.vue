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

  <table class="table-auto border-collapse border border-gray-300 mt-4">
    <thead>
      <tr>
        <th class="border border-gray-300 px-2">Name</th>
        <th class="border border-gray-300 px-2">Action</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="cat in categories" :key="cat._id">
        <td class="border border-gray-300 px-2">{{ cat.name }}</td>
        <td class="border border-gray-300 px-2">
          <button @click="deleteCategory(cat._id)" class="text-red-500">Delete</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>
