<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
 <h1>Pokedex</h1>
      <nav>
        <RouterLink to="/Equipo">Equipo</RouterLink>
        <RouterLink to="/Listado">Listado</RouterLink>
      </nav>
  <RouterView />
</template>
