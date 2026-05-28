<template>
  <tr>
    <td>{{ jugador.licencia }}</td>
    <td>{{ jugador.dorsal }}</td>
    <td>{{ jugador.nombre }}</td>
    <td>{{ jugador.puesto }}</td>
    <td>{{ jugador.equipo }}</td>
    <td>{{ jugador.goles }}</td>
    <td>{{ jugador.tarjetas }}</td>
    <td>{{ jugador.partidos }}</td>
    <td>{{ jugador.temporadas }}</td>
    <td>{{ jugador.nacionalidad }}</td>
    <td>
      <button @click="$emit('eliminar-jugador', jugador.licencia)">
        Eliminar
      </button>

      <button @click="$emit('guardar-jugador', jugador)">Guardar</button>
    </td>
  </tr>
</template>

<script setup>
defineProps({
  jugador: {
    type: Object,
    required: true,
  },
});

defineEmits(["eliminar-jugador", "guardar-jugador"]);
</script>
