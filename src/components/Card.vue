<script setup>
    import { ref } from 'vue'

    const props = defineProps({
        movie: Object,
        genres: { type: Array, default: () => [] }
    })

    function genreName(id) {
        return props.genres.find(g => g.id === id)?.name
    }

    const IMG_BASE = 'https://image.tmdb.org/t/p/w500'
    const favKey = ref(0)

    function inFavs() {
        favKey.value
        const list = JSON.parse(localStorage.getItem("movies")) || []
        return list.some(m => m.id == props.movie.id)
    }

    function toggleFav(e) {
        e.preventDefault()
        e.stopPropagation()
        let list = JSON.parse(localStorage.getItem("movies")) || []
        if (inFavs()) {
            list = list.filter(m => m.id != props.movie.id)
        } else {
            list.push({
                id: props.movie.id,
                title: props.movie.title,
                poster_path: props.movie.poster_path,
                vote_average: props.movie.vote_average,
                overview: props.movie.overview,
                genre_ids: props.movie.genre_ids,
                release_date: props.movie.release_date
            })
        }
        localStorage.setItem("movies", JSON.stringify(list))
        favKey.value++
        window.dispatchEvent(new Event('storage'))
    }
</script>

<template>
     <v-card flat class="movie-card" :to="'/detail/' + movie.id">
        <div class="img-wrapper">
            <v-img
                :src="movie.poster_path ? `${IMG_BASE}${movie.poster_path}` : 'https://via.placeholder.com/300x450?text=No+image'"
                height="100%"
                cover
                class="align-end"
            >
                <div class="d-flex pa-2 overlay-gradient w-100">
                    <v-chip size="small" color="primary" class="font-weight-bold">
                        <v-icon start size="12">mdi-star</v-icon>
                        {{ movie.vote_average?.toFixed(1) }}
                    </v-chip>
                    <v-spacer />
                    <v-btn
                        size="x-small"
                        :color="inFavs() ? 'red' : 'white'"
                        :icon="inFavs() ? 'mdi-heart' : 'mdi-heart-outline'"
                        variant="text"
                        @click="toggleFav"
                    />
                </div>
            </v-img>
        </div>

        <v-card-title class="text-body-2 font-weight-bold text-truncate pa-2">
            {{ movie.title }}
        </v-card-title>

        <div class="synopsis">
            <p>{{ movie.overview || 'Sin sinopsis disponible.' }}</p>
            <div v-if="movie.genre_ids?.length" class="d-flex flex-wrap ga-1 mt-1">
                <v-chip v-for="id in movie.genre_ids" :key="id" size="x-small" variant="outlined" color="grey">
                    {{ genreName(id) }}
                </v-chip>
            </div>
        </div>
    </v-card>
</template>

<style scoped>
    .movie-card {
        height: 350px;
        transition: cubic-bezier(0.63, 0.23, 0.00, 1.08) all 0.6s;
        cursor: pointer;
        overflow: hidden;
    }
    .movie-card:hover {
        transform: translateY(-6px);
        box-shadow: 0px 0px 25px 4px rgba(229, 9, 20, 0.35);
    }
    .img-wrapper {
        height: 280px;
        overflow: hidden;
        transition: height 0.6s cubic-bezier(0.63, 0.23, 0.00, 1.08);
    }
    .movie-card:hover .img-wrapper {
        height: 80px;
    }
    .overlay-gradient {
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
        width: 100%;
    }
    .synopsis {
        max-height: 0;
        opacity: 0;
        overflow-y: auto;
        transition: all 0.6s cubic-bezier(0.63, 0.23, 0.00, 1.08);
        font-size: 0.75rem;
        color: #aaa;
        line-height: 1.4;
    }
    .movie-card:hover .synopsis {
        max-height: 200px;
        opacity: 1;
        padding: 4px 8px 8px;
    }
    .synopsis p {
        margin: 0;
    }
</style>
