<script setup>
  import { ref } from 'vue'
  import { useRoute, useRouter } from 'vue-router'

  const route = useRoute();
  const router = useRouter();

  const IMG_BASE = 'https://image.tmdb.org/t/p/w500'

  const movie = ref(null)
  const loading = ref(true)
  const error = ref(null)
  const inFavs = ref(false)

  fetch(`https://api.themoviedb.org/3/movie/${route.params.id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=es-ES`)
    .then( res => {
      if (!res.ok) throw new Error('Película no encontrada')
      return res.json()
    })
    .then( data => {
      movie.value = data
      const previewMovies = JSON.parse(localStorage.getItem("movies")) || []
      inFavs.value = previewMovies.some( m => m.id == movie.value.id )
    })
    .catch(e => error.value = e.message)
    .finally(() => loading.value = false)

    const updateFavs = () => {
      const previewMovies = JSON.parse(localStorage.getItem("movies")) || []

      if(inFavs.value){
        localStorage.setItem("movies", JSON.stringify(previewMovies.filter(m => m.id != movie.value.id)))
        inFavs.value = false
      } else {
        previewMovies.push(movie.value)
        localStorage.setItem("movies", JSON.stringify(previewMovies))
        inFavs.value = true
      }
      window.dispatchEvent(new Event('storage'))
    }
</script>

<template>
  <v-container>
    <v-row v-if="loading">
      <v-col cols="12" class="text-center py-10">
        <v-progress-circular indeterminate color="primary" size="48" />
      </v-col>
    </v-row>

    <v-alert v-else-if="error" type="error" :title="error" class="ma-4" />

    <template v-else-if="movie">
      <v-btn variant="text" prepend-icon="mdi-arrow-left" class="mb-4" @click="router.back()">
        Volver
      </v-btn>

      <h1 class="text-h4 font-weight-bold mb-4">{{ movie.title }}</h1>

      <v-row>
        <v-col cols="12" sm="4">
          <v-img
            :src="`${IMG_BASE}${movie.poster_path}`"
            cover
            rounded
            class="mb-4"
          />
        </v-col>

        <v-col cols="12" sm="8">
          <div class="d-flex flex-wrap ga-2 mb-3">
            <v-chip color="primary">
              <v-icon start size="14">mdi-star</v-icon>
              {{ movie.vote_average?.toFixed(1) }}
            </v-chip>
            <v-chip variant="outlined" v-if="movie.release_date">
              {{ movie.release_date.split('-')[0] }}
            </v-chip>
            <v-chip variant="outlined" v-for="genre in movie.genres" :key="genre.id">
              {{ genre.name }}
            </v-chip>
          </div>

          <p v-if="movie.tagline" class="text-subtitle-1 text-grey mb-4">{{ movie.tagline }}</p>

          <h2 class="text-h6 font-weight-bold mb-2">Sinopsis</h2>
          <p class="mb-4">{{ movie.overview || 'Sin sinopsis disponible.' }}</p>

          <div v-if="movie.genres?.length" class="d-flex flex-wrap ga-1 mb-4">
            <v-chip v-for="genre in movie.genres" :key="genre.id" size="small" variant="outlined">
              {{ genre.name }}
            </v-chip>
          </div>

          <v-btn
            :color="inFavs ? 'red' : 'primary'"
            variant="tonal"
            class="mb-4"
            @click="updateFavs"
          >
            <v-icon start>
              {{ inFavs ? 'mdi-heart' : 'mdi-heart-outline' }}
            </v-icon>
            {{ inFavs ? 'Quitar de favoritos' : 'Agregar a favoritos' }}
          </v-btn>

          <v-row class="mt-2">
            <v-col cols="6" sm="3" v-if="movie.runtime">
              <p class="text-caption text-grey">Duración</p>
              <p class="font-weight-bold">{{ movie.runtime }} min</p>
            </v-col>
            <v-col cols="6" sm="3" v-if="movie.budget">
              <p class="text-caption text-grey">Presupuesto</p>
              <p class="font-weight-bold">${{ movie.budget.toLocaleString() }}</p>
            </v-col>
            <v-col cols="6" sm="3" v-if="movie.revenue">
              <p class="text-caption text-grey">Recaudación</p>
              <p class="font-weight-bold">${{ movie.revenue.toLocaleString() }}</p>
            </v-col>
            <v-col cols="6" sm="3" v-if="movie.status">
              <p class="text-caption text-grey">Estado</p>
              <p class="font-weight-bold">{{ movie.status }}</p>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </template>
  </v-container>
</template>
