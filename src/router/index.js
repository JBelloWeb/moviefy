import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import DetailView from '@/views/DetailView.vue'
import FavsView from '@/views/FavsView.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/detail/:id', name: 'Detail', component: DetailView },
  { path: '/favs', name: 'Favs', component: FavsView }
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
