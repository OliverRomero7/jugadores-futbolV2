// Se exporta como función asíncrona porque los datos se cargan desde un archivo externo
export async function getJugadores() {
  
  // Se usa fetch para pedir el archivo jugadores.json que está en la carpeta public/
  // Se usa await para esperar a que la petición termine
  const response = await fetch("/jugadores.json");

  // Si la petición falla se lanza un error con un mensaje descriptivo
  if (!response.ok) {
    throw new Error("No se pudo cargar el fichero de jugadores");
  }

  // Se usa response.json() para convertir la respuesta en un array de objetos JS
  // También necesita await porque es una operación asíncrona
  const jugadores = await response.json();
  
  return jugadores;
}