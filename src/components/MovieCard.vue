<template>
    <div class="card">
        <div class="card-img-wrapper" @click="$router.push('/movie/' + movie.id)">
            <img :src="poster" :alt="movie.title" class="card-img" />
            <div class="card-overlay">Ver detalle →</div>
        </div>

        <div class="card-info">
            <h3 class="card-title">{{ movie.title }}</h3>
            <div class="card-meta">
                <span class="rating">⭐ {{ movie.vote_average.toFixed(1) }}</span>
                <span class="year">{{ movie.release_date?.slice(0, 4) }}</span>
            </div>

            <!-- Botón favorito -->
            <button @click="store.toggleFavorito(movie)" class="fav-btn">
                {{ store.esFavorito(movie.id) ? '❤️ Guardado' : '🤍 Favorito' }}
            </button>
        </div>
    </div>
</template>

<script>
import { useMoviesStore } from '../stores/movies'
import { IMG_URL } from '../config'

export default {
    name: 'MovieCard',
    props: {
        movie: { type: Object, required: true }
    },
    setup() {
        const store = useMoviesStore()
        return { store }
    },
    computed: {
        poster() {
            return this.movie.poster_path
                ? IMG_URL + this.movie.poster_path
                : 'https://via.placeholder.com/300x450?text=Sin+imagen'
        }
    }
}
</script>

<style scoped>
.card {
    background: #030d1f;
    border-radius: 12px;
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
    display: flex;
    flex-direction: column;
}

.card:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 24px rgba(58, 255, 101, 0.3);
}

.card-img-wrapper {
    position: relative;
    cursor: pointer;
}

.card-img {
    width: 100%;
    height: 280px;
    object-fit: cover;
    display: block;
}

.card-overlay {
    position: absolute;
    inset: 0;
    background: rgba(3, 13, 31, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.2s;
    color: #3aff65;
    font-weight: bold;
}

.card-img-wrapper:hover .card-overlay {
    opacity: 1;
}

.card-info {
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
}

.card-title {
    font-size: 0.95rem;
    margin-bottom: 4px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.card-meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.85rem;
    color: #aaa;
}

.rating {
    color: #f5c518;
}

.fav-btn {
    width: 100%;
    padding: 8px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.85rem;
    background: #0a1a35;
    color: white;
    transition: background 0.2s, color 0.2s;
    border: 1px solid #1a3a5c;
}

.fav-btn:hover {
    background: #3aff65;
    color: #030d1f;
}
</style>