<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const products = ref([])
const categories = ref([])

const formProduct = ref({ _id: '', name: '', price: 0, categoryId: '' })
const isEditing = ref(false)

const fetchCategories = async () => {
  const res = await api.get('/categories')
  categories.value = res.data.data
}

const fetchProducts = async () => {
  const res = await api.get('/products')
  products.value = res.data.data
}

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

const deleteProduct = async (id) => {
  if (confirm('ลบจริงหรือไม่?')) {
    await api.delete(`/product/${id}`)
    fetchProducts()
  }
}

const editProduct = (prod) => {
  formProduct.value = { ...prod, categoryId: prod.categoryId._id || prod.categoryId }
  isEditing.value = true
}

onMounted(() => {
  fetchCategories()
  fetchProducts()
})
</script>

<template>
  <h2>Product List</h2>

  <!-- Form Add/Edit -->
  <div class="mb-4">
    <input v-model="formProduct.name" placeholder="Name" />
    <input type="number" v-model="formProduct.price" placeholder="Price" />
    <select v-model="formProduct.categoryId">
      <option value="">Select Category</option>
      <option v-for="cat in categories" :key="cat._id" :value="cat._id">{{ cat.name }}</option>
    </select>
    <button @click="saveProduct">{{ isEditing ? 'Update' : 'Add' }} Product</button>
    <button v-if="isEditing" @click="() => { isEditing=false; formProduct={_id:'',name:'',price:0,categoryId:''} }">Cancel</button>
  </div>

  <table class="table-auto border-collapse border border-gray-300">
    <thead>
      <tr>
        <th class="border border-gray-300 px-2">Name</th>
        <th class="border border-gray-300 px-2">Price</th>
        <th class="border border-gray-300 px-2">Category</th>
        <th class="border border-gray-300 px-2">Action</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="prod in products" :key="prod._id">
        <td class="border border-gray-300 px-2">{{ prod.name }}</td>
        <td class="border border-gray-300 px-2">{{ prod.price }}</td>
        <td class="border border-gray-300 px-2">{{ prod.categoryId?.name || prod.categoryId }}</td>
        <td class="border border-gray-300 px-2">
          <button @click="editProduct(prod)" class="text-blue-500">Edit</button>
          <button @click="deleteProduct(prod._id)" class="text-red-500">Delete</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>
