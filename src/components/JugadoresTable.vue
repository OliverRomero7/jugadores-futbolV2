<template>
  <section>
    <h2>{{ titulo }}</h2>

    <p v-if="jugadores.length === 0">No hay jugadores para mostrar.</p>

    <table v-else border="1">
      <thead>
        <tr>
          <th>Licencia</th>
          <th>Dorsal</th>
          <th>Nombre</th>
          <th>Puesto</th>
          <th>Equipo</th>
          <th>Goles</th>
          <th>Tarjetas</th>
          <th>Partidos</th>
          <th>Temporadas</th>
          <th>Nacionalidad</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        <!--    
        <JugadorRow
          v-for="jugador in jugadores"
          :key="jugador.licencia"
          :jugador="jugador"
          @eliminar-jugador="$emit('eliminar-jugador', $event)"
          @guardar-jugador="$emit('guardar-jugador', $event)"
        />
 -->
        <JugadorRow
          v-for="jugador in jugadores"
          :key="jugador.licencia"
          :jugador="jugador"
          @eliminar-jugador="reenviarEliminar"
          @guardar-jugador="reenviarGuardar"
        />
      </tbody>
    </table>
  </section>
</template>

<script setup>
import JugadorRow from "@/components/JugadorRow.vue";

defineProps({
  jugadores: {
    type: Array,
    required: true,
  },
  titulo: {
    type: String,
    default: "Listado de jugadores",
  },
});

//defineEmits(["eliminar-jugador", "guardar-jugador"]);

const emit = defineEmits(["eliminar-jugador", "guardar-jugador"]);

function reenviarEliminar(licencia) {
  emit("eliminar-jugador", licencia);
}

function reenviarGuardar(jugador) {
  emit("guardar-jugador", jugador);
}
</script>
