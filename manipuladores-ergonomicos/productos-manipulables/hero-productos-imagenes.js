/**
 * Hero Productos - Selector de Imágenes Dinámico
 * Similar al hero de procesos: cambiar entre selectores individuales
 * En lugar de scroll, navega entre items del carrusel
 */

/**
 * Inicializa el selector de imágenes del hero
 */
function initHeroProductosImagenes() {
  const heroSection = document.querySelector('[data-hero-producto]');
  if (!heroSection) {
    console.warn('No se encontró sección hero con atributo data-hero-producto');
    return;
  }

  const productoNombre = heroSection.getAttribute('data-hero-producto');
  if (!productoNombre) {
    console.error('Atributo data-hero-producto vacío');
    return;
  }

  cargarImagenesProducto(productoNombre, heroSection);
}

/**
 * Carga las imágenes del producto desde JSON
 */
function cargarImagenesProducto(productoNombre, heroSection) {
  const rutaJson = '../productos-imagenes-data.json';

  fetch(rutaJson)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Error cargando ${rutaJson}: ${response.statusText}`);
      }
      return response.json();
    })
    .then(data => {
      const config = data[productoNombre];

      if (!config) {
        console.error(`Producto "${productoNombre}" no encontrado en productos-imagenes-data.json`);
        return;
      }

      renderHeroImagenes(heroSection, config);
      inicializarCarruselDinamico(heroSection, config);
    })
    .catch(error => {
      console.error('Error en initHeroProductosImagenes:', error);
    });
}

/**
 * Renderiza las imágenes en el hero
 */
function renderHeroImagenes(heroSection, config) {
  const mainImg = heroSection.querySelector('[data-hero-main-img]');
  if (mainImg && config.principal) {
    mainImg.src = config.principal;
    mainImg.alt = config.previews[0]?.alt || 'Producto';
    mainImg.loading = 'lazy';
  }

  const previewGrid = heroSection.querySelector('[data-hero-preview-grid]');
  if (previewGrid && config.previews && config.previews.length > 0) {
    previewGrid.innerHTML = '';
    
    config.previews.forEach((preview, index) => {
      const item = document.createElement('div');
      item.className = 'hero-productos-selector__item';
      if (index === 0) item.classList.add('active');
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      item.setAttribute('data-preview-index', index);
      
      const img = document.createElement('img');
      img.src = preview.thumb || preview.src || preview.full || config.principal;
      img.alt = preview.alt || '';
      img.loading = 'lazy';
      // Guardar la url de la versión completa para usar al seleccionar
      const fullUrl = preview.full || preview.src || config.principal;
      img.setAttribute('data-full', fullUrl);
      
      item.appendChild(img);
      previewGrid.appendChild(item);
    });
  }
}

/**
 * Inicializa el carrusel dinámico (como el hero de procesos)
 */
function inicializarCarruselDinamico(heroSection, config) {
  const mainImg = heroSection.querySelector('[data-hero-main-img]');
  const previewItems = heroSection.querySelectorAll('.hero-productos-selector__item');
  const btnPrev = heroSection.querySelector('[data-carousel-prev]');
  const btnNext = heroSection.querySelector('[data-carousel-next]');

  if (!mainImg || previewItems.length === 0 || !btnPrev || !btnNext) {
    console.warn('Carrusel: Faltan elementos necesarios');
    return;
  }

  let selectorActual = 0;

  console.log('✅ Carrusel inicializado correctamente');

  /**
   * Actualiza la imagen principal y el selector activo
   */
  function actualizarSelectorActivo(indice) {
    // Validar índice
    if (indice < 0 || indice >= previewItems.length) return;

    selectorActual = indice;

    // Remover clase active de todos
    previewItems.forEach(item => item.classList.remove('active'));

    // Activar el item actual
    const itemActivo = previewItems[selectorActual];
    itemActivo.classList.add('active');

    // Cambiar imagen principal
    const previewImg = itemActivo.querySelector('img');
    if (previewImg) {
      const fullSrc = previewImg.getAttribute('data-full') || previewImg.getAttribute('src');
      const newAlt = previewImg.getAttribute('alt') || mainImg.alt || '';

      mainImg.style.opacity = '0.5';
      
      setTimeout(() => {
        mainImg.src = fullSrc;
        mainImg.alt = newAlt;
        mainImg.style.opacity = '1';
      }, 150);
    }
  }

  /**
   * Ir al siguiente selector
   */
  function irAlSiguiente() {
    const siguienteIndice = (selectorActual + 1) % previewItems.length;
    actualizarSelectorActivo(siguienteIndice);
    console.log('➡️ Siguiente selector:', siguienteIndice);
  }

  /**
   * Ir al selector anterior
   */
  function irAlAnterior() {
    const anteriorIndice = (selectorActual - 1 + previewItems.length) % previewItems.length;
    actualizarSelectorActivo(anteriorIndice);
    console.log('⬅️ Anterior selector:', anteriorIndice);
  }

  // Event listeners en los botones
  btnPrev.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    irAlAnterior();
  });

  btnNext.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    irAlSiguiente();
  });

  // Hacer los items clickeables para cambiar selector
  previewItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      actualizarSelectorActivo(index);
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        actualizarSelectorActivo(index);
      }
    });
  });

  console.log('✅ Total de selectores:', previewItems.length);
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHeroProductosImagenes);
} else {
  initHeroProductosImagenes();
}
