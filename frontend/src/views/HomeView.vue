<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

// Swiper
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/pagination'
import { Autoplay, Pagination } from 'swiper/modules'

// import รูปจาก src/images
import banner1 from '../images/banner1.png'
import banner2 from '../images/banner2.png'
import banner3 from '../images/banner3.jpg'

const router = useRouter()

const banners = ref([banner1, banner2, banner3])
const products = ref([])
const categories = ref([])

const fetchProducts = async () => {
  const res = await api.get('/products')
  products.value = res.data.data
}

const fetchCategories = async () => {
  const res = await api.get('/categories')
  categories.value = res.data.data.map(cat => ({
    ...cat,
    productCount: cat.productCount ?? 0
  }))
}

onMounted(() => {
  fetchProducts()
  fetchCategories()
})

// handlers
const goToProduct = (prod) => router.push(`/products/${prod._id}`)
const goToCategory = (cat) => router.push(`/category/${cat._id}`)
</script>

<template>
  <div class="space-y-12 px-4 md:px-8">

    <!-- Banner -->
    <section class="w-full h-96">
      <Swiper
        :modules="[Autoplay, Pagination]"
        :autoplay="{ delay: 2500 }"
        :speed="2000"
        loop
        pagination
        class="h-full rounded overflow-hidden"
      >
        <SwiperSlide v-for="(img, i) in banners" :key="i">
          <img :src="img" class="w-full h-full object-cover" />
        </SwiperSlide>
      </Swiper>
    </section>

    <!-- Products -->
    <section v-if="products.length">
      <h2 class="text-xl font-bold mb-4">Products</h2>
      <Swiper
        :key="products.length"          
        :modules="[Autoplay]"
        :slides-per-view="3"
        :space-between="16"
        loop
        :autoplay="{ delay: 2000, disableOnInteraction: false }"
        :speed="1200"
        class="pb-4"
        :breakpoints="{
          0: { slidesPerView: 2 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 }
        }"
      >
        <SwiperSlide v-for="prod in products" :key="prod._id" >
          <div
            class="bg-white border p-4 rounded shadow hover:shadow-xl transition cursor-pointer flex flex-col h-full"
            @click="goToProduct(prod)"
          >
            <h3 class="font-semibold mb-2">{{ prod.name }}</h3>
            <p class="text-gray-600 mt-auto">{{ prod.price }} ฿ | {{ prod.categoryId?.name || 'No Category' }}</p>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>

    <!-- Categories -->
    <section v-if="categories.length">
      <h2 class="text-xl font-bold mb-4">Categories</h2>
      <Swiper
        :key="categories.length"       
        :modules="[Autoplay]"
        :slides-per-view="4"
        :space-between="16"
        loop
        :autoplay="{ delay: 2000, disableOnInteraction: false }"
        :speed="1200"
        class="pb-4"
        :breakpoints="{
          0: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 4 }
        }"
      >
        <SwiperSlide v-for="cat in categories" :key="cat._id">
          <div
            class="bg-white border p-4 rounded shadow hover:shadow-xl transition text-center cursor-pointer flex flex-col h-full justify-between"
            @click="goToCategory(cat)"
          >
            <h3 class="font-semibold mb-2">{{ cat.name }}</h3>
            <p class="text-sm text-gray-500 mt-auto">{{ cat.productCount }} products</p>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>

  </div>
</template>
