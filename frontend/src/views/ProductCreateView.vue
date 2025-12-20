<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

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

const validateProduct = () => {
  const missing = []
  if (!formProduct.value.name) missing.push('ชื่อสินค้า')
  
  // price ให้ถือว่า 0 valid
  if (formProduct.value.price === '' || formProduct.value.price === null || formProduct.value.price === undefined) {
    missing.push('ราคาสินค้า')
  }
  
  if (!formProduct.value.categoryId) missing.push('หมวดหมู่สินค้า')

  if (missing.length > 0) {
    alertMessage.value = `กรุณากรอกข้อมูล ${missing.join(' , ')}`
    showAlert.value = true
    return false
  }
  return true
}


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
  if (confirm('ลบจริงหรือไม่?')) {
    await api.delete(`/product/${id}`)
    fetchProducts()
  }
}

// edit product
const editProduct = (product) => {
  formProduct.value = { ...product, categoryId: product.categoryId._id || product.categoryId }
  isEditing.value = true
}

// category CRUD inside modal
const addCategory = async () => {
  if (!newCategory.value) {
    alertMessage.value = 'กรุณากรอกข้อมูล ชื่อหมวดหมู่สินค้า'
    showAlert.value = true
    return
  }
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

onMounted(() => {
  fetchCategories()
  fetchProducts()
})
</script>

<template>
  <h2>Product CRUD</h2>

  <!-- Product Form -->
  <div class="border p-4 mb-6">
    <input v-model="formProduct.name" placeholder="Name" class="border p-1 mr-2"/>
    <input type="number" v-model="formProduct.price" placeholder="Price" class="border p-1 mr-2"/>
    <select v-model="formProduct.categoryId" class="border p-1 mr-2">
      <option value="">Select Category</option>
      <option v-for="cat in categories" :key="cat._id" :value="cat._id">{{ cat.name }}</option>
    </select>
    <button @click="saveProduct" class="bg-blue-500 text-white p-1">{{ isEditing ? 'Update' : 'Add' }} Product</button>
    <button v-if="isEditing" @click="() => { isEditing=false; formProduct={_id:'',name:'',price:0,categoryId:''} }" class="bg-gray-400 text-white p-1 ml-2">Cancel</button>

    <!-- Open Modal Button -->
    <button @click="showCategoryModal = true" class="bg-green-500 text-white p-1 ml-2">+ Category</button>
  </div>

  <!-- Product List -->
  <ul class="mb-6">
    <li v-for="prod in products" :key="prod._id" class="border p-2 mb-1">
      {{ prod.name }} - {{ prod.price }} - {{ prod.categoryId?.name || prod.categoryId }}
      <button @click="editProduct(prod)" class="bg-yellow-500 text-white p-1 ml-2">Edit</button>
      <button @click="deleteProduct(prod._id)" class="bg-red-500 text-white p-1 ml-2">Delete</button>
    </li>
  </ul>

  <!-- Category Modal -->
  <div v-if="showCategoryModal" class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
    <div class="bg-white p-4 rounded w-96">
      <h3 class="mb-2">Manage Categories</h3>
      <input v-model="newCategory" placeholder="New Category" class="border p-1 mr-2"/>
      <button @click="addCategory" class="bg-blue-500 text-white p-1">Add</button>
      <ul class="mt-2">
        <li v-for="cat in categories" :key="cat._id" class="flex justify-between border p-1 mb-1">
          {{ cat.name }}
          <button @click="deleteCategory(cat._id)" class="bg-red-500 text-white p-1">Delete</button>
        </li>
      </ul>
      <button @click="showCategoryModal = false" class="bg-gray-400 text-white p-1 mt-2">Close</button>
    </div>
  </div>

  <!-- Alert Modal -->
<transition name="fade">
  <div v-if="showAlert" class="fixed inset-0 flex items-center justify-center z-50">
    <div class="absolute inset-0 bg-black bg-opacity-50"></div>
    <div class="bg-white rounded-lg p-6 shadow-lg z-10 w-96">
      <div class="flex items-center">
        <svg class="w-6 h-6 text-red-500 mr-2" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
        </svg>
        <h3 class="text-red-600 font-bold">ข้อผิดพลาด</h3>
        <button @click="showAlert=false" class="ml-auto text-gray-400 hover:text-gray-600">&times;</button>
      </div>
      <p class="mt-2 text-sm text-gray-700">{{ alertMessage }}</p>
      <div class="mt-4 text-right">
        <button @click="showAlert=false" class="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600">ปิด</button>
      </div>
    </div>
  </div>
</transition>

</template>

<style>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>

