<template>
    <div class="home">
        <h1 class="titulo">❤️ Mis Favoritos</h1>

        <!-- Sin favoritos -->
        <div v-if="store.favoritos.length === 0" class="estado">
            <p>No tienes películas guardadas aún.</p>
            <router-link to="/" class="btn-reintentar">Explorar películas</router-link>
        </div>

        <!-- Grid de favoritos -->
        <div v-else class="grid">
            <MovieCard v-for="pelicula in store.favoritos" :key="pelicula.id" :movie="pelicula" />
        </div>
    </div>
</template>

<script>
import { useMoviesStore } from '../stores/movies'
import MovieCard from '../components/MovieCard.vue'

export default {
    name: 'FavoritosView',
    components: { MovieCard },
    setup() {
        const store = useMoviesStore()
        return { store }
    }
}
</script>

<style scoped>
.home {
    max-width: 1200px;
    margin: 0 auto;
    padding: 32px 16px;
}

.titulo {
    font-family: 'Bebas Neue', cursive;
    font-size: 2.5rem;
    text-align: center;
    letter-spacing: 2px;
    margin-bottom: 24px;
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 20px;
}

.estado {
    text-align: center;
    padding: 64px 16px;
    color: #aaa;
    font-size: 1.1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
}

.btn-reintentar {
    padding: 10px 20px;
    background: #e50914;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    text-decoration: none;
}
</style>