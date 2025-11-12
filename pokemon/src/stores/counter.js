import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', ()=> {
  const seleccionados = ref([])

  function CargarPoke (pokemon){
    if (seleccionados.value.includes(pokemon)) {
      alert("Este pokemon ya esta en tu equipo")
      return
    }
    seleccionados.value.push(pokemon)
  }

  return {CargarPoke, seleccionados}
})
