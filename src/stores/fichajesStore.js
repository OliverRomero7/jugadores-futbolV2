// Se importa defineStore de pinia para crear el store
import { defineStore } from "pinia";

// Se define y exporta el store con el nombre "fichajes"
export const useFichajesStore = defineStore("fichajes", {
  
  // state define las variables reactivas del store
  state: () => ({
    jugadoresFichados: [],
  }),

  actions: {
    // Se añade un jugador a la lista si no existe ya (comprobando por licencia)
    ficharJugador(jugador) {
      const existe = this.jugadoresFichados.some(
        (j) => j.licencia === jugador.licencia,
      );

      // Solo se añade si no estaba ya fichado
      if (!existe) {
        this.jugadoresFichados.push(jugador);
      }
    },

    // Se elimina un jugador de la lista filtrando por licencia
    eliminarFichaje(licencia) {
      this.jugadoresFichados = this.jugadoresFichados.filter(
        (jugador) => jugador.licencia !== licencia,
      );
    },
  },
});