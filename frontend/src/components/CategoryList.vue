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
  <div class="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow">
    <h2 class="text-2xl font-bold mb-4">Category List</h2>

    <div class="flex mb-4">
      <input
        v-model="newCategory"
        placeholder="New category"
        class="flex-1 p-2 border border-gray-300 rounded-l"
      />
      <button
        @click="addCategory"
        class="bg-blue-500 text-white px-4 rounded-r hover:bg-blue-600"
      >
        Add
      </button>
    </div>

    <ul class="space-y-2">
      <li
        v-for="cat in categories"
        :key="cat._id"
        class="flex justify-between items-center p-2 bg-white rounded shadow"
      >
        <span>{{ cat.name }}</span>
        <button
          @click="deleteCategory(cat._id)"
          class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </li>
    </ul>
  </div>
</template>
