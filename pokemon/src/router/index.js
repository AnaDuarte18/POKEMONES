import { createRouter, createWebHistory } from 'vue-router'
import Equipo from '../views/Equipo-pokemon.vue'
import Listado from '../views/Listado.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/Equipo',
      name: 'Equipo',
      component: Equipo
    },
    {
      path: '/Listado',
      name: 'listado',
      component: Listado
    },
  ],
})

export default router