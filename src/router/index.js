import { createRouter, createWebHistory } from "vue-router";

// Se importan las dos vistas que corresponden a cada ruta
import JugadoresView from "@/views/JugadoresView.vue";
import JugadoresFichadosView from "@/views/JugadoresFichadosView.vue";

const routes = [
  {
    // Ruta raíz redirige automáticamente a /jugadores
    path: "/",
    redirect: "/jugadores",
  },
  {
    // Ruta principal que muestra la lista de jugadores con filtros
    path: "/jugadores",
    name: "jugadores",
    component: JugadoresView,
  },
  {
    // Ruta que muestra los jugadores que se han ido fichando
    path: "/fichados",
    name: "fichados",
    component: JugadoresFichadosView,
  },
];

const router = createRouter({
  // Se usa createWebHistory para URLs limpias sin el símbolo #
  history: createWebHistory(),
  routes,
});

export default router;