/**
 * Script para renderizar dinámicamente la sección de Características Principales
 * desde un archivo JSON centralizado
 */

function renderCaracteristicas() {
  // Obtener el nombre del producto de la URL o atributo data del contenedor
  const caracteristicasContainer = document.getElementById('caracteristicas-container');
  if (!caracteristicasContainer) return;

  const productoNombre = caracteristicasContainer.getAttribute('data-producto');
  if (!productoNombre) {
    console.error('Atributo data-producto no especificado');
    return;
  }

  // Ruta relativa al archivo JSON (2 niveles arriba desde los HTML)
  const rutaJson = '../caracteristicas-data.json';

  fetch(rutaJson)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Error cargando ${rutaJson}: ${response.statusText}`);
      }
      return response.json();
    })
    .then(data => {
      const caracteristicas = data[productoNombre]?.caracteristicas;

      if (!caracteristicas) {
        console.error(`Producto "${productoNombre}" no encontrado en caracteristicas-data.json`);
        return;
      }

      // Generar HTML de características
      const html = caracteristicas
        .map(cara => {
          const iconPath = `/imagenes/manipuladores-ergonomicos/${cara.icon}`;
          return `
            <div class="caracteristica-card">
              <div class="caracteristica-icon">
                <img src="${iconPath}" alt="${cara.title}" loading="lazy">
              </div>
              <h3>${cara.title}</h3>
              <p>${cara.description}</p>
            </div>
          `;
        })
        .join('');

      // Insertar en el contenedor de grid
      const grid = caracteristicasContainer.querySelector('.caracteristicas-grid');
      if (grid) {
        grid.innerHTML = html;
      }
    })
    .catch(error => {
      console.error('Error en renderCaracteristicas:', error);
    });
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderCaracteristicas);
} else {
  renderCaracteristicas();
}
