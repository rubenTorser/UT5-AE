// A: Tarjetas
//
// Acuerdo con B y C: cada tarjeta es un elemento con la clase "tarjeta"
// y con data-id, data-nombre, data-categoria y data-valor.

/**
 * Vacía #catalogo y crea una tarjeta por cada elemento de la lista
 * (createElement, textContent, dataset). Después llama a actualizarContador().
 * @param {Array} lista - elementos del catálogo
 */
function pintarTarjetas(lista) {
  const contenedor = document.getElementById("catalogo");
  for (const elemento of lista) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");
    tarjeta.dataset.id = elemento.id;
    tarjeta.dataset.nombre = elemento.nombre;
    tarjeta.dataset.categoria = elemento.categoria;
    tarjeta.dataset.valor = elemento.valor;

    
    contenedor.appendChild(tarjeta);
  }
  actualizarContador();
}
