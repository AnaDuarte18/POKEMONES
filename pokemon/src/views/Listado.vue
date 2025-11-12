<script setup>

import { ref, onMounted } from 'vue'
import axios from 'axios'
import {useCounterStore} from '@/stores/counter.js'
let listadoPokemon = ref([])

const Pinia = useCounterStore()

  function Cargar (pokemon){
    if (Pinia.seleccionados.length < 5) {
      Pinia.CargarPoke(pokemon)
      pokemon.seleccionado = pokemon
      alert(pokemon.name + " YO TE ELIJO")
    }else{
      alert("No puedes agregar mas pokemon, tu equipo ya esta lleno")
    }
    
  }

async function Mostrar() {
  try {
    const respuesta = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=151')
    listadoPokemon.value = respuesta.data.results.map((pokemon, index) => ({
      id: index + 1,
      name: pokemon.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`
    }))
  }
  catch (error) {
    console.error('Error en la respuesta de la API:', error)
  }
}

onMounted(Mostrar)


</script>

<template>  
    <div class="TARJETA" style="display: grid;">
      <div v-for="pokemon in listadoPokemon" :key="pokemon.id" class="tarjeta-individual">
        <h2>{{ pokemon.name }}</h2>
        <p>{{ pokemon.id }}</p>
        <img :src="pokemon.image" :alt="pokemon.name" />
        <button @click="Cargar(pokemon)">Agregar al Equipo </button>
        </div>
    </div>
</template>