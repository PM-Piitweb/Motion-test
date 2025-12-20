<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../services/api'

const route = useRoute()
const category = ref(null)
const products = ref([])

// ดึงข้อมูล category และสินค้าที่อยู่ใน category
const fetchCategory = async () => {
  const res = await api.get(`/category/${route.params.id}`)
  category.value = res.data
  if (category.value.products) {
    products.value = category.value.products
  }
}

onMounted(fetchCategory)
</script>

<template>
  <div v-if="category">
    <h1>{{ category.name }}</h1>

    <h2 class="mt-4 font-semibold">Products in this category</h2>
    <ul class="list-disc ml-6 mt-2">
      <li v-for="prod in products" :key="prod._id">
        {{ prod.name }} - {{ prod.price }} ฿
      </li>
    </ul>
  </div>
  <div v-else>
    Loading...
  </div>
</template>
