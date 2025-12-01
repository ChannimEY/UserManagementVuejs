<template>
  <div id="app">
    <NavBar v-if="$route.path !== '/'" />
    <RouterView />
  </div>
</template>

<script setup lang="ts">
import NavBar from "./components/NavBar.vue";
</script>

<style scoped></style>
