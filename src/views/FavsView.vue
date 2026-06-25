<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import Card from '@/components/Card.vue'
import SearchBar from '@/components/SearchBar.vue'
import FilterPanel from '@/components/FilterPanel.vue'

const router = useRouter()

const movies = ref([])
const genres = ref([])
const query = ref('')
const filters = ref({ genre: null, year: '' })

function loadFavs() {
  movies.value = JSON.parse(localStorage.getItem("movies")) || []
}

const filteredMovies = computed(() => {
  return movies.value.filter(m => {
    const q = query.value.toLowerCase()
    if (q && !m.title?.toLowerCase().includes(q)) return false
    if (filters.value.genre && !m.genre_ids?.includes(Number(filters.value.genre))) return false
    if (filters.value.year && !m.release_date?.startsWith(filters.value.year)) return false
    return true
  })
})

function onSearch() { /* query reactivo ya se actualiza, computed auto » filtrado */ }
function onClearSearch() { query.value = '' }
function onFilterChange(f) { filters.value = f }
function onClearFilters() { filters.value = { genre: null, year: '' } }

async function fetchGenres() {
  const key = import.meta.env.VITE_TMDB_API_KEY
  try {
    const res = await fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${key}&language=es-ES`)
    genres.value = (await res.json()).genres
  } catch (e) {
    console.error(e)
  }
}

onMounted(async () => {
  await fetchGenres()
  loadFavs()
  window.addEventListener('storage', loadFavs)
})

onUnmounted(() => {
  window.removeEventListener('storage', loadFavs)
})
</script>

<template>
  <v-container>
    <v-btn variant="text" prepend-icon="mdi-arrow-left" class="mb-2" @click="router.back()">
      Volver
    </v-btn>

    <h1 class="text-h4 font-weight-bold mb-4">
      <v-icon start color="red">mdi-heart</v-icon>
      Mis Favoritos
    </h1>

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

    <v-row v-if="filteredMovies.length">
      <v-col v-for="movie in filteredMovies" :key="movie.id" cols="12" sm="6" lg="4">
        <Card :movie="movie" :genres="genres" />
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col cols="12" class="text-center py-10 text-grey">
        <v-icon size="64" class="mb-2">mdi-heart-outline</v-icon>
        <p class="text-h6">No tienes películas favoritas aún</p>
        <v-btn variant="tonal" color="primary" class="mt-4" to="/">
          Explorar películas
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>
