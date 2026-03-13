import { defineStore } from 'pinia'
import axios from 'axios'
import { API_KEY, BASE_URL } from '../config'

export const useMoviesStore = defineStore('movies', {
    state: () => ({
        peliculas: [],
        favoritos: JSON.parse(localStorage.getItem('favoritos')) || [],
        cargando: false,
        error: null,
        busqueda: '',
        filtroGenero: '',
        ordenamiento: 'popularidad',
        generos: [],
        temaOscuro: JSON.parse(localStorage.getItem('temaOscuro')) ?? true,
    }),

    getters: {
        peliculasFiltradas(state) {
            let resultado = [...state.peliculas]

            if (state.busqueda) {
                resultado = resultado.filter(p =>
                    p.title.toLowerCase().includes(state.busqueda.toLowerCase())
                )
            }

            if (state.filtroGenero) {
                resultado = resultado.filter(p =>
                    p.genre_ids?.includes(Number(state.filtroGenero))
                )
            }

            if (state.ordenamiento === 'nombre_asc') {
                resultado.sort((a, b) => a.title.localeCompare(b.title))
            } else if (state.ordenamiento === 'nombre_desc') {
                resultado.sort((a, b) => b.title.localeCompare(a.title))
            } else if (state.ordenamiento === 'rating') {
                resultado.sort((a, b) => b.vote_average - a.vote_average)
            } else if (state.ordenamiento === 'fecha') {
                resultado.sort((a, b) => new Date(b.release_date) - new Date(a.release_date))
            }

            return resultado
        },

        esFavorito: (state) => (id) => {
            return state.favoritos.some(f => f.id === id)
        }
    },

    actions: {
        async cargarPeliculas() {
            this.cargando = true
            this.error = null
            try {
                const res = await axios.get(`${BASE_URL}/movie/popular`, {
                    params: { api_key: API_KEY, language: 'es-ES', page: 1 }
                })
                this.peliculas = res.data.results
            } catch (e) {
                this.error = 'Error al cargar las películas. Verifica tu conexión.'
            } finally {
                this.cargando = false
            }
        },

        async cargarGeneros() {
            try {
                const res = await axios.get(`${BASE_URL}/genre/movie/list`, {
                    params: { api_key: API_KEY, language: 'es-ES' }
                })
                this.generos = res.data.genres
            } catch (e) {
                console.error('Error cargando géneros')
            }
        },

        toggleFavorito(pelicula) {
            const index = this.favoritos.findIndex(f => f.id === pelicula.id)
            if (index === -1) {
                this.favoritos.push(pelicula)
            } else {
                this.favoritos.splice(index, 1)
            }
            localStorage.setItem('favoritos', JSON.stringify(this.favoritos))
        },

        toggleTema() {
            this.temaOscuro = !this.temaOscuro
            localStorage.setItem('temaOscuro', JSON.stringify(this.temaOscuro))
        }
    }
})