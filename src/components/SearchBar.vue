<script setup>
defineProps({ query: String })
defineEmits(['update:query', 'search', 'clear'])
</script>

<template>
  <v-text-field
    :model-value="query"
    @update:model-value="$emit('update:query', $event)"
    label="Buscar películas..."
    prepend-inner-icon="mdi-magnify"
    clearable
    hide-details
    variant="solo-filled"
    density="comfortable"
    class="mb-2"
    @click:clear="$emit('clear')"
    @keyup.enter="$emit('search')"
  />
</template>
