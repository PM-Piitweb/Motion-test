import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductsView from '../views/ProductsView.vue'
import ProductDetailView from '../views/ProductDetailView.vue'
import ProductCreateView from '../views/ProductCreateView.vue'
import TableView from '../views/TableView.vue'  
import CategoriesView from '../views/CategoriesView.vue'
import CategoryDetailView from '../views/CategoryDetailView.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/products', name: 'Products', component: ProductsView },
  { path: '/products/:id', name: 'ProductDetail', component: ProductDetailView },
  { path: '/product/create', name: 'ProductCreate', component: ProductCreateView },
  { path: '/table', component: TableView },
  { path: '/categories', component: CategoriesView },
  { path: '/category/:id', component: CategoryDetailView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
