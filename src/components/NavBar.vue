<template>
  <nav class="navbar">
    <router-link to="/" class="logo">🎬 MUBI4U</router-link>
    <div class="nav-links">
      <router-link to="/" class="nav-link">Inicio</router-link>
      <router-link to="/favoritos" class="nav-link">
        ❤️ Favoritos
        <span v-if="store.favoritos.length > 0" class="badge">
          {{ store.favoritos.length }}
        </span>
      </router-link>
      <button @click="store.toggleTema()" class="tema-btn">
        {{ store.temaOscuro ? '☀️' : '🌙' }}
      </button>
    </div>
  </nav>
</template>

<script>
import { useMoviesStore } from '../stores/movies'

export default {
  name: 'NavBar',
  setup() {
    const store = useMoviesStore()
    return { store }
  }
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 32px;
  background-color: #151558;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #1e1e8a;
}

.logo {
  font-size: 1.5rem;
  color: #ffffff;
  text-decoration: none;
  font-family: "Climate Crisis", sans-serif;
  font-optical-sizing: auto;
  font-weight: 400;
  font-style: normal;
  font-variation-settings: "YEAR" 1979;
}

.logo:hover {
  color: #3aff65;
  transition: color 0.2s;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
}

.nav-link {
  color: #ffffff;
  text-decoration: none;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: color 0.2s;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: #3aff65;
}

.badge {
  background: #3aff65;
  color: #030d1f;
  border-radius: 50%;
  padding: 1px 6px;
  font-size: 0.75rem;
  font-weight: bold;
}

.tema-btn {
  background: transparent;
  border: 1px solid #3aff65;
  border-radius: 8px;
  padding: 5px 10px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}

.tema-btn:hover {
  background: #3aff65;
}

@media (max-width: 600px) {
  .navbar { padding: 12px 16px; }
  .nav-link { font-size: 0.85rem; }
  .logo { font-size: 1.2rem; }
}
</style>