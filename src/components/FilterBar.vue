<template>
    <div class="filter-bar">

        <input :value="store.busqueda" @input="store.busqueda = $event.target.value" type="text"
            placeholder="🔍 Buscar película..." class="input" />

        <select :value="store.filtroGenero" @change="store.filtroGenero = $event.target.value" class="input">
            <option value="">🎭 Todos los géneros</option>
            <option v-for="genero in store.generos" :key="genero.id" :value="genero.id">
                {{ genero.name }}
            </option>
        </select>

        <select :value="store.ordenamiento" @change="store.ordenamiento = $event.target.value" class="input">
            <option value="popularidad">🔥 Popularidad</option>
            <option value="rating">⭐ Mejor rating</option>
            <option value="fecha">📅 Más recientes</option>
            <option value="nombre_asc">🔤 Nombre A-Z</option>
            <option value="nombre_desc">🔤 Nombre Z-A</option>
        </select>

        <button @click="limpiar" class="btn-limpiar">✕ Limpiar</button>

    </div>
</template>

<script>
import { useMoviesStore } from '../stores/movies'

export default {
    name: 'FilterBar',
    setup() {
        const store = useMoviesStore()

        function limpiar() {
            store.busqueda = ''
            store.filtroGenero = ''
            store.ordenamiento = 'popularidad'
        }

        return { store, limpiar }
    }
}
</script>

<style scoped>
.filter-bar {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    justify-content: center;
    margin: 24px 0;
}

.input {
    padding: 10px 14px;
    border-radius: 8px;
    border: 1px solid #333;
    background: #ffffff;
    color: rgb(0, 0, 0);
    font-size: 0.95rem;
}

.input:focus {
    outline: none;
    border-color: #e50914;
}

.btn-limpiar {
    padding: 10px 16px;
    background: #333;
    color: rgb(255, 255, 255);
    border: none;
    border-radius: 8px;
    cursor: pointer;
}

.btn-limpiar:hover {
    background: #e50914;
}

@media (max-width: 600px) {
    .input {
        width: 100%;
    }
}
</style>