<template>
  <main>
    <h1>Jugadores fichados</h1>

    <!-- Se pasa la lista de fichados del store como prop a la tabla -->
    <JugadoresTable
      titulo="Plantilla fichada"
      :jugadores="fichajesStore.jugadoresFichados"
      @eliminar-jugador="eliminarFichaje"
      @guardar-jugador="ficharJugador"
    />
  </main>
</template>

<script setup>
import JugadoresTable from "@/components/JugadoresTable.vue";

// Se importa el store de fichajes para acceder a la lista de jugadores fichados
import { useFichajesStore } from "@/stores/fichajesStore";

// Se obtiene la instancia del store
const fichajesStore = useFichajesStore();

// Se elimina un jugador de la lista de fichados llamando a la action del store
function eliminarFichaje(licencia) {
  fichajesStore.eliminarFichaje(licencia);
}

// Se ficha un jugador llamando a la action del store
// En esta vista el botón "Guardar" vuelve a fichar, pero el store ya controla duplicados
function ficharJugador(jugador) {
  fichajesStore.ficharJugador(jugador);
}
</script>