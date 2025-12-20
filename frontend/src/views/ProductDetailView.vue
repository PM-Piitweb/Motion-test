<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../services/api'

const route = useRoute()
const product = ref(null)

const fetchProduct = async () => {
  const id = route.params.id
  const res = await api.get(`/product/${id}`)
  product.value = res.data
}

onMounted(fetchProduct)
</script>

<template>
  <div v-if="product">
    <h2>{{ product.name }}</h2>
    <p>Price: {{ product.price }}</p>
    <p>Category: {{ product.categoryId?.name || product.categoryId }}</p>
    <p>Created at: {{ new Date(product.createdAt).toLocaleString() }}</p>
  </div>
  <div v-else>
    Loading...
  </div>
</template>
