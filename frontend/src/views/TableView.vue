<script setup>
import { ref, onMounted, reactive } from 'vue'
import api from '../services/api'

// state
const viewType = ref('products') // products | categories

const products = ref([])
const categories = ref([])

// form state for modal
const showModal = ref(false)
const formData = reactive({ _id: '', name: '', price: '0', categoryId: '' })
const isEditing = ref(false)
const showAlert = ref(false)
const alertMessage = ref('')

// fetch data
const fetchProducts = async () => {
  const res = await api.get('/products')
  products.value = res.data.data
}

const fetchCategories = async () => {
  const res = await api.get('/categories')
  categories.value = res.data.data
}

onMounted(() => {
  fetchProducts()
  fetchCategories()
})

// modal handlers
const openAddModal = () => {
  formData._id = ''
  formData.name = ''
  formData.price = 0
  formData.categoryId = ''
  isEditing.value = false
  showModal.value = true
}

const openEditModal = (item) => {
  formData._id = item._id
  formData.name = item.name
  formData.price = item.price || 0
  formData.categoryId = item.categoryId?._id || item.categoryId || ''
  isEditing.value = true
  showModal.value = true
}

const saveData = async () => {
  const missing = []

  if (!formData.name) missing.push('ชื่อสินค้า')

  if (viewType.value === 'products') {
    if (formData.price === '' || formData.price === null) missing.push('ราคาสินค้า')
    if (!formData.categoryId) missing.push('หมวดหมู่สินค้า')
  }

  if (missing.length > 0) {
    alertMessage.value = viewType.value === 'products'
      ? `กรุณากรอกข้อมูล ${missing.join(' , ')}`
      : 'กรุณากรอกข้อมูล ชื่อหมวดหมู่สินค้า'
    showAlert.value = true
    return
  }

  if (viewType.value === 'products') {
    if (isEditing.value) await api.put(`/product/${formData._id}`, formData)
    else await api.post('/product', formData)
    fetchProducts()
  } else {
    if (isEditing.value) await api.put(`/category/${formData._id}`, { name: formData.name })
    else await api.post('/category', { name: formData.name })
    fetchCategories()
  }

  showModal.value = false
}


// delete handler
const deleteItem = async (id) => {
  if (!confirm('ลบจริงหรือไม่?')) return

  if (viewType.value === 'products') {
    await api.delete(`/product/${id}`)
    fetchProducts()
  } else {
    await api.delete(`/category/${id}`)
    fetchCategories()
  }
}
</script>

<template>
  <h1 class="text-2xl font-bold mb-4">Table View</h1>

  <!-- select view type -->
  <div class="mb-4">
    <label>View: </label>
    <select v-model="viewType" class="border px-2 py-1">
      <option value="products">Products</option>
      <option value="categories">Categories</option>
    </select>
    <button @click="openAddModal" class="ml-4 px-3 py-1 bg-blue-500 text-white rounded">Add</button>
  </div>

  <!-- table -->
  <table class="w-full border border-gray-300">
    <thead class="bg-gray-100">
      <tr>
        <th class="border px-2 py-1">Name</th>
        <th v-if="viewType==='products'" class="border px-2 py-1">Price</th>
        <th v-if="viewType==='products'" class="border px-2 py-1">Category</th>
        <th class="border px-2 py-1">Created At</th>
        <th class="border px-2 py-1">Updated At</th>
        <th class="border px-2 py-1">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in viewType==='products' ? products : categories" :key="item._id">
        <td class="border px-2 py-1">{{ item.name }}</td>
        <td v-if="viewType==='products'" class="border px-2 py-1">{{ item.price }}</td>
        <td v-if="viewType==='products'" class="border px-2 py-1">{{ item.categoryId?.name || item.categoryId }}</td>
        <td class="border px-2 py-1">{{ new Date(item.createdAt).toLocaleString() }}</td>
        <td class="border px-2 py-1">{{ new Date(item.updatedAt).toLocaleString() }}</td>
        <td class="border px-2 py-1">
          <button @click="openEditModal(item)" class="px-2 py-1 bg-yellow-500 text-white rounded mr-1">Edit</button>
          <button @click="deleteItem(item._id)" class="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
        </td>
      </tr>
    </tbody>
  </table>

  <!-- modal -->
  <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
    <div class="bg-white p-4 rounded w-96">
      <h2 class="text-xl font-bold mb-2">{{ isEditing ? 'Edit' : 'Add' }} {{ viewType === 'products' ? 'Product' : 'Category' }}</h2>

      <div class="mb-2">
        <input v-model="formData.name" placeholder="Name" class="border px-2 py-1 w-full" />
      </div>

      <div v-if="viewType==='products'" class="mb-2">
        <input type="number" v-model="formData.price" placeholder="Price" class="border px-2 py-1 w-full" />
      </div>

      <div v-if="viewType==='products'" class="mb-2">
        <select v-model="formData.categoryId" class="border px-2 py-1 w-full">
          <option value="">Select Category</option>
          <option v-for="cat in categories" :key="cat._id" :value="cat._id">{{ cat.name }}</option>
        </select>
      </div>

      <div class="flex justify-end space-x-2">
        <button @click="showModal=false" class="px-3 py-1 bg-gray-300 rounded">Cancel</button>
        <button @click="saveData" class="px-3 py-1 bg-blue-500 text-white rounded">{{ isEditing ? 'Update' : 'Add' }}</button>
      </div>
    </div>
  </div>

  <!-- Alert Modal -->
<div v-if="showAlert" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
  <div class="bg-white rounded p-4 w-80 animate-fadeIn">
    <div class="flex items-center mb-2">
      <svg class="w-6 h-6 text-red-500 mr-2" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      <div class="font-semibold text-red-600">Warning</div>
    </div>
    <p class="mb-4">{{ alertMessage }}</p>
    <button @click="showAlert=false" class="px-3 py-1 bg-red-500 text-white rounded w-full">Close</button>
  </div>
</div>

</template>

<style>
@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(-10px); }
  100% { opacity: 1; transform: translateY(0); }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-out;
}
</style>
