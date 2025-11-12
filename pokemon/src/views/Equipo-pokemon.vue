<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import {useCounterStore} from '@/stores/counter.js'

const Pinia = useCounterStore()
const listadoPokemon= ref([])
const equipo = ref('')

async function guardar() {

  const Miequipo = {
    nombre: equipo.value,
    pokemones: Pinia.seleccionados.map(p=>p.name)
  }

  try {
    const respuesta = await axios.post('http://localhost:3000/api/guardar', Miequipo)
    
    if(respuesta.data.success){
      listadoPokemon.value.push(Miequipo)
      console.log('Equipo guardado con éxito:', respuesta.data);
      equipo.value=""
    }else{
      console.log('Equipo guardado con éxito:', respuesta.data);
    } 
  } catch (error) {
    console.error('Error en la respuesta de la API:', error);
  }
}

async function MostrarEquipo() {
  try {
    const respuesta = await axios.get('http://localhost:3000/api/listado')
    listadoPokemon.value = respuesta.data;
  }
  catch (error) {
    console.error('Error en la respuesta de la API:', error)
  }
}

onMounted(MostrarEquipo)
</script>
<template>
    <h1></h1>
      <div>
        <h2>Equipo:</h2>
        <div v-for="pokemon in Pinia.seleccionados" :key="pokemon.id">
        <h2>{{ pokemon.name }}</h2>
        <img :src="pokemon.image" :alt="pokemon.name" />
      </div>
    </div>

    <form action="" @submit.prevent="guardar()">
      <label for="">Nombre del equipo</label>
      <input type="text" v-model="equipo">
      <input type="submit" value="Guardar equipo">
    </form>

<h2>Mis equipos</h2>
    <div v-for="i in listadoPokemon" :key="i.id">
<p>{{ i.nombre }}</p>
<p>{{ i.pokemones }}</p>
    </div>
</template>