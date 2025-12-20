<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

// router
const router = useRouter()

// state
const products = ref([])
const categories = ref([])

// Modal state for validation
const showAlert = ref(false)
const alertMessage = ref('')

// form state
const formProduct = ref({ _id: '', name: '', price: '0', categoryId: '' })
const isEditing = ref(false)

// modal state for category
const showCategoryModal = ref(false)
const newCategory = ref('')

// fetch data
const fetchCategories = async () => {
  const res = await api.get('/categories')
  categories.value = res.data.data
}

const fetchProducts = async () => {
  const res = await api.get('/products')
  products.value = res.data.data
}

// validation
const validateProduct = () => {
  const missing = []
  if (!formProduct.value.name) missing.push('Product Name')
  
  if (formProduct.value.price === '' || formProduct.value.price === null || formProduct.value.price === undefined) {
    missing.push('Price')
  }
  
  if (!formProduct.value.categoryId) missing.push('Category')

  if (missing.length > 0) {
    alertMessage.value = `Please fill in: ${missing.join(', ')}`
    showAlert.value = true
    return false
  }
  return true
}

// save product
const saveProduct = async () => {
  if (!validateProduct()) return

  if (isEditing.value) {
    await api.put(`/product/${formProduct.value._id}`, formProduct.value)
    isEditing.value = false
  } else {
    await api.post('/product', formProduct.value)
  }

  formProduct.value = { _id: '', name: '', price: '', categoryId: '' }
  fetchProducts()
}

// delete product
const deleteProduct = async (id) => {
  if (confirm('Are you sure you want to delete this product?')) {
    await api.delete(`/product/${id}`)
    fetchProducts()
  }
}

// edit product
const editProduct = (product) => {
  formProduct.value = { ...product, categoryId: product.categoryId._id || product.categoryId }
  isEditing.value = true
}

// category CRUD
const addCategory = async () => {
  if (!newCategory.value) {
    alertMessage.value = 'Please enter a category name'
    showAlert.value = true
    return
  }
  await api.post('/category', { name: newCategory.value })
  newCategory.value = ''
  fetchCategories()
}

const deleteCategory = async (id) => {
  if (confirm('Are you sure you want to delete this category?')) {
    await api.delete(`/category/${id}`)
    fetchCategories()
  }
}

// back button
const goBack = () => router.back()

onMounted(() => {
  fetchCategories()
  fetchProducts()
})
</script>

<template>
  <div class="p-4 md:p-8 space-y-6">

    <!-- Page Title -->
    <h1 class="text-3xl md:text-4xl font-bold text-gray-800">Product Management</h1>

    <!-- Product Form -->
    <div class="bg-white p-4 rounded shadow flex flex-col md:flex-row gap-3 items-start md:items-center flex-wrap">
      <input v-model="formProduct.name" placeholder="Product Name" class="border rounded-md p-2 flex-1"/>
      <input type="number" v-model="formProduct.price" placeholder="Price" class="border rounded-md p-2 flex-1"/>
      <select v-model="formProduct.categoryId" class="border rounded-md p-2 flex-1">
        <option value="">Select Category</option>
        <option v-for="cat in categories" :key="cat._id" :value="cat._id">{{ cat.name }}</option>
      </select>
      <div class="flex gap-2 flex-wrap">
        <button @click="saveProduct" class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
          {{ isEditing ? 'Update' : 'Add' }} Product
        </button>
        <button v-if="isEditing" @click="() => { isEditing=false; formProduct={_id:'',name:'',price:'0',categoryId:''} }"
                class="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>
        <button @click="showCategoryModal = true" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
          + Category
        </button>
      </div>
    </div>

    <!-- Products List -->
    <div class="overflow-x-auto">
      <table class="min-w-full bg-white rounded shadow">
        <thead class="bg-gray-100">
          <tr>
            <th class="text-left p-2">Name</th>
            <th class="text-left p-2">Price</th>
            <th class="text-left p-2">Category</th>
            <th class="text-center p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="prod in products" :key="prod._id" class="border-b hover:bg-gray-50">
            <td class="p-2">{{ prod.name }}</td>
            <td class="p-2">{{ prod.price }}</td>
            <td class="p-2">{{ prod.categoryId?.name || prod.categoryId }}</td>
            <td class="p-2 text-center flex gap-2 justify-center">
              <button @click="editProduct(prod)" class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded">Edit</button>
              <button @click="deleteProduct(prod._id)" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">Delete</button>
            </td>
          </tr>
          <tr v-if="products.length === 0">
            <td colspan="4" class="text-center p-4 text-gray-500">No products available</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Category Modal -->
    <div v-if="showCategoryModal" class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div class="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
        <h3 class="text-xl font-semibold mb-4">Manage Categories</h3>
        <div class="flex gap-2 mb-4">
          <input v-model="newCategory" placeholder="New Category" class="border rounded-md p-2 flex-1"/>
          <button @click="addCategory" class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">Add</button>
        </div>
        <ul class="max-h-64 overflow-y-auto">
          <li v-for="cat in categories" :key="cat._id" class="flex justify-between items-center border-b p-2">
            <span>{{ cat.name }}</span>
            <button @click="deleteCategory(cat._id)" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">Delete</button>
          </li>
        </ul>
        <button @click="showCategoryModal=false" class="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded mt-4 w-full">Close</button>
      </div>
    </div>

    <!-- Alert Modal -->
    <transition name="fade">
      <div v-if="showAlert" class="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div class="absolute inset-0 bg-black bg-opacity-50"></div>
        <div class="bg-white rounded-lg p-6 shadow-lg z-10 w-full max-w-md">
          <div class="flex items-center mb-2">
            <svg class="w-6 h-6 text-red-500 mr-2" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
            <h3 class="text-red-600 font-bold">Error</h3>
            <button @click="showAlert=false" class="ml-auto text-gray-400 hover:text-gray-600">&times;</button>
          </div>
          <p class="text-gray-700">{{ alertMessage }}</p>
          <div class="mt-4 text-right">
            <button @click="showAlert=false" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">Close</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<style>
/* fade transition for alert */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
