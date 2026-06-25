<script setup>
import { ref, watch } from 'vue'

defineProps({ genres: { type: Array, default: () => [] } })
const emit = defineEmits(['change', 'clear'])

const filters = ref({ genre: null, year: '' })
const open = ref(false)

watch(filters, () => emit('change', { ...filters.value }), { deep: true })

function clearAll() {
  filters.value = { genre: null, year: '' }
  open.value = false
  emit('clear')
}
</script>

<template>
  <v-btn
    variant="tonal"
    size="small"
    class="mb-4"
    @click="open = !open"
  >
    <v-icon start>mdi-filter-variant</v-icon>
    {{ open ? 'Ocultar filtros' : 'Filtros' }}
  </v-btn>

  <v-expand-transition>
    <v-card v-if="open" class="pa-4 mb-4" flat>
      <v-row dense align="end">
        <v-col cols="6">
          <v-select
            v-model="filters.genre"
            :items="genres"
            item-title="name"
            item-value="id"
            label="Género"
            clearable
            hide-details
            variant="outlined"
            density="compact"
          />
        </v-col>
        <v-col cols="6">
          <v-text-field
            v-model.number="filters.year"
            label="Año"
            type="number"
            min="1900"
            max="2099"
            hide-details
            variant="outlined"
            density="compact"
          />
        </v-col>
      </v-row>
      <v-btn variant="text" color="error" size="small" class="mt-2" @click="clearAll">
        <v-icon start>mdi-close</v-icon>Limpiar filtros
      </v-btn>
    </v-card>
  </v-expand-transition>
</template>
