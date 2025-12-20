<script setup>
import { ref } from 'vue'
import CategoryView from './views/CategoryView.vue'
import ProductView from './views/ProductView.vue'

const activeMenu = ref('category')
</script>

<template>
  <div>
    <nav class="mb-4">
      <button @click="activeMenu='category'" :class="activeMenu==='category'?'font-bold':''">Category</button>
      <button @click="activeMenu='product'" :class="activeMenu==='product'?'font-bold':''">Product</button>
    </nav>

    <CategoryView v-if="activeMenu==='category'" />
    <ProductView v-if="activeMenu==='product'" />
  </div>
</template>
