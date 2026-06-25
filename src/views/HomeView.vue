<script setup>
import { ref, onMounted } from 'vue'
import Card from '../components/Card.vue'
import SearchBar from '../components/SearchBar.vue'
import FilterPanel from '../components/FilterPanel.vue'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const movies = ref([])
const genres = ref([])
const loading = ref(true)
const query = ref('')
const filters = ref({ genre: null, year: '' })

function buildUrl() {
  if (query.value) {
    return `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query.value)}&language=es-ES`
  }
  const hasFilters = filters.value.genre || filters.value.year
  if (hasFilters) {
    const params = new URLSearchParams({ api_key: API_KEY, language: 'es-ES' })
    if (filters.value.genre) params.append('with_genres', filters.value.genre)
    if (filters.value.year) params.append('primary_release_year', filters.value.year)
    return `https://api.themoviedb.org/3/discover/movie?${params}`
  }
  return `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}&language=es-ES`
}

async function fetchMovies() {
  loading.value = true
  try {
    const res = await fetch(buildUrl())
    if (!res.ok) throw new Error('Error en la búsqueda')
    movies.value = (await res.json()).results
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

async function fetchGenres() {
  try {
    const res = await fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=es-ES`)
    genres.value = (await res.json()).genres
  } catch (e) {
    console.error(e)
  }
}

function onSearch() { fetchMovies() }
function onClearSearch() { query.value = ''; fetchMovies() }
function onFilterChange(f) { filters.value = f; fetchMovies() }
function onClearFilters() { filters.value = { genre: null, year: '' }; fetchMovies() }

onMounted(async () => {
  await fetchGenres()
  await fetchMovies()
})
</script>

<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <SearchBar
          :query="query"
          @update:query="query = $event"
          @search="onSearch"
          @clear="onClearSearch"
        />
        <FilterPanel
          :genres="genres"
          @change="onFilterChange"
          @clear="onClearFilters"
        />
      </v-col>
    </v-row>

    <v-row>
      <v-col v-if="loading" cols="12" class="text-center py-10">
        <v-progress-circular indeterminate color="primary" size="48" />
      </v-col>

      <v-col v-else-if="movies.length == 0" cols="12" class="text-center py-10">
        <v-icon size="64" color="grey">mdi-filmstrip-off</v-icon>
        <p class="text-h6 text-grey">No se encontraron películas</p>
      </v-col>

      <v-col v-for="movie in movies" :key="movie.id" cols="12" sm="4" md="3" lg="2">
        <Card :movie="movie" :genres="genres" />
      </v-col>
    </v-row>
  </v-container>
</template>
