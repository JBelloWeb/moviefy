<script setup>
    import {ref} from 'vue'
    const show = ref(false)

    const navItems = [
        {title: "Home", to: "/", icon: "mdi-home"},
        {title: "Favs", to: "/favs", icon: "mdi-heart"},
    ]
</script>

<template>
<v-app-bar>
    <v-app-bar-nav-icon @click=" show = !show "></v-app-bar-nav-icon>
    <v-app-bar-title>
        Moviefy
    </v-app-bar-title>

    <v-spacer />

    <div>
        <v-btn v-for="item in navItems" :to="item.to" :prepend-icon="item.icon">{{ item.title }}</v-btn>
    </div>
</v-app-bar>

<v-navigation-drawer temporary v-model="show">
    <v-list nav>
        <v-list-item v-for="item in navItems" link :title="item.title" :to="item.to" :prepend-icon="item.icon"></v-list-item>
    </v-list>
</v-navigation-drawer>
</template>