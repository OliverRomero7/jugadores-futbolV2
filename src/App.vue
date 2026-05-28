<template>
  <header>
    <h1>Gestión de futbolistas</h1>

    <nav>
      <!-- RouterLink genera enlaces de navegación sin recargar la página -->
      <RouterLink to="/jugadores">Jugadores</RouterLink>
      |
      <RouterLink to="/fichados">Fichados</RouterLink>
    </nav>
  </header>

  <!-- RouterView es donde se renderiza la vista correspondiente a la ruta activa -->
  <RouterView />
</template>