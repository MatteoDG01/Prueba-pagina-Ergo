// otros-productos.js
// Carga dinámica de "Otros productos manipulables" en todos los clusters

const productosManipulables = [
  {
    id: 'sacos',
    nombre: 'Sacos',
    descripcion: 'Desde sacos pequeños hasta sacos de gran volumen. Manipulación segura y rápida sin daños al contenido.',
    imagen: '../../imagenes/manipuladores-ergonomicos/producto-sacos.avif',
    alt: 'Sacos',
    url: '../sacos/sacos.html'
  },
  {
    id: 'cajas',
    nombre: 'Cajas',
    descripcion: 'Cajas de cartón, plástico o madera. Manipulación precisa para paletizado y embalaje automatizado.',
    imagen: '../../imagenes/manipuladores-ergonomicos/producto-cajas.avif',
    alt: 'Cajas',
    url: '../cajas/cajas.html'
  },
  {
    id: 'baldes',
    nombre: 'Baldes',
    descripcion: 'Contenedores de distintos tamaños. Ideal para industria química, alimentaria y de servicios.',
    imagen: '../../imagenes/manipuladores-ergonomicos/producto-baldes.avif',
    alt: 'Baldes',
    url: '../baldes/baldes.html'
  },
  {
    id: 'planchas',
    nombre: 'Planchas',
    descripcion: 'Láminas de metal, vidrio o compuestos. Manipulación de carga frágil con máxima precisión.',
    imagen: '../../imagenes/manipuladores-ergonomicos/producto-planchas.avif',
    alt: 'Planchas',
    url: '../planchas/planchas.html'
  },
  {
    id: 'kegs',
    nombre: 'Kegs',
    descripcion: 'Barriles y toneles de capacidad variable. Manipulación segura y precisa para industria cervecera, alimentaria y de bebidas.',
    imagen: '../../imagenes/manipuladores-ergonomicos/producto-kegs.avif',
    alt: 'Kegs',
    url: '../kegs/kegs.html'
  },
  {
    id: 'equipaje',
    nombre: 'Equipaje',
    descripcion: 'Maletas, baúles y equipaje aéreo. Soluciones especializadas para manipulación segura en aeropuertos y puertos marítimos.',
    imagen: '../../imagenes/manipuladores-ergonomicos/producto-equipaje.avif',
    alt: 'Equipaje',
    url: '../equipaje/equipaje.html'
  }
];

function cargarOtrosProductos(productoActualId) {
  const contenedor = document.getElementById('otros-productos-manipulables');
  if (!contenedor) return;

  // Detectar profundidad del HTML actual
  let rutaBase = '';
  const path = window.location.pathname;
  // Ejemplo: /manipuladores-ergonomicos/productos-manipulables/equipaje/equipaje.html
  // Contar cuántos niveles hay desde public_html
  const niveles = path.split('/').length - path.split('/').indexOf('public_html') - 2;
  for (let i = 0; i < niveles; i++) {
    rutaBase += '../';
  }
  rutaBase += 'imagenes/manipuladores-ergonomicos/';

  const productosFiltrados = productosManipulables.filter(p => p.id !== productoActualId);

  let html = `
    <section class="otros-productos-section">
      <h2>Otros productos manipulables</h2>
      <div class="otros-productos-grid">
        ${productosFiltrados.map(p => `
          <a class="otros-productos-card" href="${p.url}">
            <img src="${rutaBase}${p.imagen.split('/').pop()}" alt="${p.alt}" loading="lazy">
            <h3>${p.nombre}</h3>
            <p>${p.descripcion}</p>
            <span class="explore-link">Explorar →</span>
          </a>
        `).join('')}
      </div>
    </section>
  `;
  contenedor.innerHTML = html;
}
