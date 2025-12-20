<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

// state
const products = ref([])
const categories = ref([])

// form state
const formProduct = ref({ _id: '', name: '', price: 0, categoryId: '' })
const isEditing = ref(false)

// fetch category และ product
const fetchCategories = async () => {
  const res = await api.get('/categories')
  categories.value = res.data.data
}

const fetchProducts = async () => {
  const res = await api.get('/products')
  products.value = res.data.data
}

// add หรือ update product
const saveProduct = async () => {
  if (!formProduct.value.name || !formProduct.value.price || !formProduct.value.categoryId) {
    return alert('กรอกข้อมูลให้ครบ')
  }

  if (isEditing.value) {
    await api.put(`/product/${formProduct.value._id}`, formProduct.value)
    isEditing.value = false
  } else {
    await api.post('/product', formProduct.value)
  }

  formProduct.value = { _id: '', name: '', price: 0, categoryId: '' }
  fetchProducts()
}

// delete product
const deleteProduct = async (id) => {
  if (confirm('ลบจริงหรือไม่?')) {
    await api.delete(`/product/${id}`)
    fetchProducts()
  }
}

// set form เพื่อ edit
const editProduct = (product) => {
  formProduct.value = { ...product, categoryId: product.categoryId._id || product.categoryId }
  isEditing.value = true
}

const cancelEdit = () => {
  isEditing.value = false
  formProduct.value = { _id: '', name: '', price: 0, categoryId: '' }
}

onMounted(() => {
  fetchCategories()
  fetchProducts()
})
</script>

<template>
  <div class="max-w-3xl mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow">
    <h2 class="text-2xl font-bold mb-4">Product List</h2>

    <!-- Add/Edit Form -->
    <div class="mb-6 p-4 bg-white rounded shadow space-y-4">
      <div class="flex flex-col md:flex-row md:space-x-4 space-y-2 md:space-y-0">
        <input
          v-model="formProduct.name"
          placeholder="Name"
          class="flex-1 p-2 border border-gray-300 rounded"
        />
        <input
          type="number"
          v-model="formProduct.price"
          placeholder="Price"
          class="flex-1 p-2 border border-gray-300 rounded"
        />
        <select
          v-model="formProduct.categoryId"
          class="flex-1 p-2 border border-gray-300 rounded"
        >
          <option value="">Select Category</option>
          <option v-for="cat in categories" :key="cat._id" :value="cat._id">
            {{ cat.name }}
          </option>
        </select>
      </div>

      <div class="flex space-x-2">
        <button
          @click="saveProduct"
          class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {{ isEditing ? 'Update' : 'Add' }} Product
        </button>
        <button
          v-if="isEditing"
          @click="cancelEdit"
          class="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
        >
          Cancel
        </button>
      </div>
    </div>

    <!-- Product List -->
    <ul class="space-y-2">
      <li
        v-for="prod in products"
        :key="prod._id"
        class="flex justify-between items-center p-2 bg-white rounded shadow"
      >
        <span>{{ prod.name }} - {{ prod.price }} - {{ prod.categoryId?.name || prod.categoryId }}</span>
        <div class="space-x-2">
          <button
            @click="editProduct(prod)"
            class="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
          >
            Edit
          </button>
          <button
            @click="deleteProduct(prod._id)"
            class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>
