<script setup>
import { ref, onMounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

// router
const router = useRouter()
const goBack = () => router.back()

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

  if (!formData.name) missing.push('Name')

  if (viewType.value === 'products') {
    if (formData.price === '' || formData.price === null) missing.push('Price')
    if (!formData.categoryId) missing.push('Category')
  }

  if (missing.length > 0) {
    alertMessage.value = `Please fill in: ${missing.join(', ')}`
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
  if (!confirm('Are you sure?')) return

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
  <div class="p-4 md:p-8 space-y-6">

    <!-- Page Title -->
    <h1 class="text-3xl md:text-4xl font-bold text-gray-800">Table View</h1>

    <!-- select view type -->
    <div class="flex flex-col md:flex-row items-center gap-3 mb-4">
      <div class="flex items-center gap-2">
        <label class="font-medium">View:</label>
        <select v-model="viewType" class="border px-3 py-1 rounded-md">
          <option value="products">Products</option>
          <option value="categories">Categories</option>
        </select>
      </div>
      <button @click="openAddModal" class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
        Add {{ viewType === 'products' ? 'Product' : 'Category' }}
      </button>
    </div>

    <!-- table -->
    <div class="overflow-x-auto">
      <table class="min-w-full border border-gray-300 rounded-lg overflow-hidden">
        <thead class="bg-gray-100">
          <tr>
            <th class="px-3 py-2 text-left">Name</th>
            <th v-if="viewType==='products'" class="px-3 py-2 text-left">Price</th>
            <th v-if="viewType==='products'" class="px-3 py-2 text-left">Category</th>
            <th class="px-3 py-2 text-left">Created At</th>
            <th class="px-3 py-2 text-left">Updated At</th>
            <th class="px-3 py-2 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in viewType==='products' ? products : categories" :key="item._id"
              class="border-b hover:bg-gray-50">
            <td class="px-3 py-2">{{ item.name }}</td>
            <td v-if="viewType==='products'" class="px-3 py-2">{{ item.price }}</td>
            <td v-if="viewType==='products'" class="px-3 py-2">{{ item.categoryId?.name || item.categoryId }}</td>
            <td class="px-3 py-2">{{ new Date(item.createdAt).toLocaleString() }}</td>
            <td class="px-3 py-2">{{ new Date(item.updatedAt).toLocaleString() }}</td>
            <td class="px-3 py-2 text-center flex justify-center gap-2">
              <button @click="openEditModal(item)" class="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">Edit</button>
              <button @click="deleteItem(item._id)" class="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
            </td>
          </tr>
          <tr v-if="(viewType==='products' ? products.length : categories.length) === 0">
            <td :colspan="viewType==='products' ? 6 : 4" class="text-center p-4 text-gray-500">
              No {{ viewType === 'products' ? 'products' : 'categories' }} available
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
        <h2 class="text-xl font-bold mb-4">{{ isEditing ? 'Edit' : 'Add' }} {{ viewType === 'products' ? 'Product' : 'Category' }}</h2>

        <div class="mb-3">
          <input v-model="formData.name" placeholder="Name" class="border px-3 py-2 w-full rounded-md"/>
        </div>

        <div v-if="viewType==='products'" class="mb-3">
          <input type="number" v-model="formData.price" placeholder="Price" class="border px-3 py-2 w-full rounded-md"/>
        </div>

        <div v-if="viewType==='products'" class="mb-3">
          <select v-model="formData.categoryId" class="border px-3 py-2 w-full rounded-md">
            <option value="">Select Category</option>
            <option v-for="cat in categories" :key="cat._id" :value="cat._id">{{ cat.name }}</option>
          </select>
        </div>

        <div class="flex justify-end gap-2">
          <button @click="showModal=false" class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
          <button @click="saveData" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">{{ isEditing ? 'Update' : 'Add' }}</button>
        </div>
      </div>
    </div>

    <!-- Alert Modal -->
    <div v-if="showAlert" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg p-6 w-full max-w-sm shadow-lg animate-fadeIn">
        <div class="flex items-center mb-3">
          <svg class="w-6 h-6 text-red-500 mr-2" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
          <div class="font-semibold text-red-600">Warning</div>
        </div>
        <p class="mb-4">{{ alertMessage }}</p>
        <button @click="showAlert=false" class="px-4 py-2 bg-red-500 text-white rounded w-full hover:bg-red-600">Close</button>
      </div>
    </div>
  </div>
</template>

<style>
@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(-10px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn { animation: fadeIn 0.3s ease-out; }
</style>
