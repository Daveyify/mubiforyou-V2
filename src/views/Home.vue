<template>
    <div class="home">
        <h1 class="titulo">Películas Populares</h1>

        <FilterBar />

        <div v-if="store.cargando" class="estado">
            <div class="spinner"></div>
            <p>Cargando películas...</p>
        </div>

        <div v-else-if="store.error" class="estado error">
            <p>{{ store.error }}</p>
            <button @click="store.cargarPeliculas()" class="btn-reintentar">Reintentar</button>
        </div>

        <div v-else-if="store.peliculasFiltradas.length === 0" class="estado">
            <p>🎬 No se encontraron películas con esos filtros.</p>
            <button @click="limpiarFiltros" class="btn-reintentar">Limpiar filtros</button>
        </div>

        <div v-else class="grid">
            <MovieCard v-for="pelicula in store.peliculasFiltradas" :key="pelicula.id" :movie="pelicula" />
        </div>
    </div>
</template>

<script>
import { useMoviesStore } from '../stores/movies'
import MovieCard from '../components/MovieCard.vue'
import FilterBar from '../components/FilterBar.vue'

export default {
    name: 'HomeView',
    components: { MovieCard, FilterBar },
    setup() {
        const store = useMoviesStore()

        // Carga películas y géneros al entrar
        store.cargarPeliculas()
        store.cargarGeneros()

        function limpiarFiltros() {
            store.busqueda = ''
            store.filtroGenero = ''
            store.ordenamiento = 'popularidad'
        }

        return { store, limpiarFiltros }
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
    text-align: center;
    font-size: 1.8rem;
    margin-bottom: 8px;
    color: #1150b6;
    font-family: "Boldonse", system-ui;
    font-weight: 400;
    font-style: normal
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 20px;
}

.loading,
.error,
.empty {
    text-align: center;
    padding: 48px;
    font-size: 1.2rem;
    color: #aaa;
}

.error {
    color: #e50914;
}

.spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #333;
    border-top-color: #e50914;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

.btn-reintentar {
    padding: 10px 20px;
    background: #e50914;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}
</style>