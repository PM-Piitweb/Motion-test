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

onMounted(() => {
  fetchCategories()
  fetchProducts()
})
</script>

<template>
  <h2>Product List</h2>

  <!-- Add/Edit Form -->
  <div>
    <input v-model="formProduct.name" placeholder="Name" />
    <input type="number" v-model="formProduct.price" placeholder="Price" />
    <select v-model="formProduct.categoryId">
      <option value="">Select Category</option>
      <option v-for="cat in categories" :key="cat._id" :value="cat._id">
        {{ cat.name }}
      </option>
    </select>
    <button @click="saveProduct">{{ isEditing ? 'Update' : 'Add' }} Product</button>
    <button v-if="isEditing" @click="() => { isEditing=false; formProduct={_id:'',name:'',price:0,categoryId:''} }">Cancel</button>
  </div>

  <!-- Product List -->
  <ul>
    <li v-for="prod in products" :key="prod._id">
      {{ prod.name }} - {{ prod.price }} - {{ prod.categoryId?.name || prod.categoryId }}
      <button @click="editProduct(prod)">Edit</button>
      <button @click="deleteProduct(prod._id)">Delete</button>
    </li>
  </ul>
</template>
