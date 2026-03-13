import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Home.vue'
import MovieDetail from '../views/Movie.vue'
import FavoritosView from '../views/Favorites.vue'

const routes = [
    { path: '/', component: HomeView },
    { path: '/movie/:id', component: MovieDetail },
    { path: '/favoritos', component: FavoritosView }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router