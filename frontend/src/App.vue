<script setup>
import { ref, onMounted } from 'vue'
import api from './services/api'
import CategoryList from './components/CategoryList.vue'
import ProductList from './components/ProductList.vue'

const categories = ref([])

onMounted(async () => {
  try {
    const res = await api.get('/categories') // <-- แก้ตรงนี้
    categories.value = res.data.data
  } catch (err) {
    console.error(err)
  }
})
</script>

<template>
  <h1>Demo Product Management</h1>
  <CategoryList />
  <ProductList />
</template>
