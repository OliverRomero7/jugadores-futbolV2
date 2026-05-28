<template>
  <main>
    <h1>Lista de jugadores</h1>

    <section>
      <label>
        Equipo:
        <select v-model="equipoSeleccionado">
          <option value="">Todos</option>
          <option v-for="equipo in equipos" :key="equipo" :value="equipo">
            {{ equipo }}
          </option>
        </select>
      </label>

      <label>
        Nacionalidad:
        <select v-model="nacionalidadSeleccionada">
          <option value="">Todas</option>
          <option
            v-for="nacionalidad in nacionalidades"
            :key="nacionalidad"
            :value="nacionalidad"
          >
            {{ nacionalidad }}
          </option>
        </select>
      </label>

      <label>
        Puesto:
        <select v-model="puestoSeleccionado">
          <option value="">Todos</option>
          <option v-for="puesto in puestos" :key="puesto" :value="puesto">
            {{ puesto }}
          </option>
        </select>
      </label>
    </section>

    <!-- Se muestra mientras los datos están cargando -->
    <p v-if="cargando">Cargando jugadores...</p>

    <!-- Se muestra si hubo algún error en la carga -->
    <p v-if="error">{{ error }}</p>

    <!-- Se muestra el total de jugadores fichados hasta el momento -->
    <section>
      <p>
        Jugadores fichados hasta el momento:
        <strong>{{ totalFichados }}</strong>
      </p>
    </section>

    <!-- La tabla solo se muestra cuando no está cargando y no hay error -->
    <JugadoresTable
      v-if="!cargando && !error"
      titulo="Jugadores disponibles"
      :jugadores="jugadoresFiltrados"
      @eliminar-jugador="eliminarJugador"
      @guardar-jugador="ficharJugador"
    />
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import JugadoresTable from "@/components/JugadoresTable.vue";

// Se importa la función del servicio que carga los datos con fetch
import { getJugadores } from "@/services/jugadoresService";

// Se importa el store de fichajes
import { useFichajesStore } from "@/stores/fichajesStore";

const fichajesStore = useFichajesStore();

// Lista local de jugadores, empieza vacía hasta que cargue el fetch
const jugadores = ref([]);

// Variables para controlar el estado de la carga
const cargando = ref(false);
const error = ref("");

const equipoSeleccionado = ref("");
const nacionalidadSeleccionada = ref("");
const puestoSeleccionado = ref("");

// onMounted ejecuta el código cuando el componente se monta en el DOM
// Se usa para cargar los jugadores al entrar en la vista
onMounted(async () => {
  try {
    cargando.value = true;
    // Se usa await para esperar a que getJugadores() devuelva los datos
    jugadores.value = await getJugadores();
  } catch (e) {
    error.value = "Error al cargar los jugadores";
  } finally {
    // finally se ejecuta siempre, haya error o no
    cargando.value = false;
  }
});

const equipos = computed(() => {
  return [...new Set(jugadores.value.map((jugador) => jugador.equipo))];
});

const nacionalidades = computed(() => {
  return [...new Set(jugadores.value.map((jugador) => jugador.nacionalidad))];
});

const puestos = computed(() => {
  return [...new Set(jugadores.value.map((jugador) => jugador.puesto))];
});

const jugadoresFiltrados = computed(() => {
  return jugadores.value.filter((jugador) => {
    const cumpleEquipo =
      equipoSeleccionado.value === "" ||
      jugador.equipo === equipoSeleccionado.value;

    const cumpleNacionalidad =
      nacionalidadSeleccionada.value === "" ||
      jugador.nacionalidad === nacionalidadSeleccionada.value;

    const cumplePuesto =
      puestoSeleccionado.value === "" ||
      jugador.puesto === puestoSeleccionado.value;

    return cumpleEquipo && cumpleNacionalidad && cumplePuesto;
  });
});

// Se obtiene el total de fichados desde el store con un computed
const totalFichados = computed(() => {
  return fichajesStore.jugadoresFichados.length;
});

// Se elimina un jugador de la lista local
function eliminarJugador(licencia) {
  jugadores.value = jugadores.value.filter(
    (jugador) => jugador.licencia !== licencia,
  );
}

// Se ficha un jugador añadiéndolo al store de Pinia
function ficharJugador(jugador) {
  fichajesStore.ficharJugador(jugador);
}
</script>