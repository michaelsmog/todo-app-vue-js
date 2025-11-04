<template>
  <div id="app">
    <RouterView />
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
</script>

<style>
/* optional global styles */
body {
  font-family: Arial, sans-serif;
  margin: 2rem;
}

#app {
  max-width: 600px;
  margin: 0 auto;
}
</style>
