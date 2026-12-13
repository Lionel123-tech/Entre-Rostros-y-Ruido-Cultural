import { createRouter, createWebHistory } from 'vue-router'
import Inicio from './views/Inicio.vue'
import Comentarios from './views/Comentarios.vue'
import Archivo from './views/Archivo.vue'

const routes = [
  { path: '/', name: 'Inicio', component: Inicio },
  { path: '/comentarios', name: 'Comentarios', component: Comentarios },
  { path: '/archivo', name: 'Archivo', component: Archivo }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router