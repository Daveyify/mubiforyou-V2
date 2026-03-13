<template>
  <div id="app" :class="{ 'tema-claro': !store.temaOscuro }">
    <NavBar />
    <router-view />
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'
import { useMoviesStore } from './stores/movies'

export default {
  name: 'App',
  components: { NavBar },
  setup() {
    const store = useMoviesStore()
    return { store }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  background-color: #ffffff;
  color: #ffffff;
  transition: background 0.3s, color 0.3s;
}

#app {
  min-height: 100vh;
}

/* Tema claro */
#app.tema-claro {
  background-color: #f5f5f5;
  color: #111;
}

#app.tema-claro body {
  background-color: #f5f5f5;
}
</style>