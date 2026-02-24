/**
 * Selector de Imágenes Interactivo
 * Sistema dinámico para galerías de producto
 */

// Configuración de selectores por página
const SELECTORES_CONFIG = {

  'alimentacion-polvo': {
    principal: '/imagenes/manipuladores-ergonomicos/hero-alimentacion-polvos.avif',
    previews: [
      { src: '/imagenes/manipuladores-ergonomicos/hero-alimentacion-polvos.avif', alt: 'Vista principal del sistema hermético' },
      { thumb: '/imagenes/manipuladores-ergonomicos/polvos-1-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/polvos-1.avif', alt: 'Alimentación de baldes de polvo' },
      { src: '/imagenes/manipuladores-ergonomicos/producto-sacos.avif', alt: 'Alimentación de sacos de polvo' },
      { thumb: '/imagenes/manipuladores-ergonomicos/polvos-2-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/polvos-2.avif', alt: 'Sistema de filtración HEPA' }
    ]
  },
  'alimentacion-liquidos': {
    principal: '/imagenes/manipuladores-ergonomicos/hero-alimentacion-liquidos.avif',
    previews: [
      { src: '/imagenes/manipuladores-ergonomicos/hero-alimentacion-liquidos.avif', alt: 'Vista principal del sistema de líquidos' },
      { src: '/imagenes/manipuladores-ergonomicos/producto-kegs.avif', alt: 'Transferencia de kegs' },
      { src: '/imagenes/manipuladores-ergonomicos/producto-baldes.avif', alt: 'Transferencia de baldes' },
      { thumb: '/imagenes/manipuladores-ergonomicos/liquidos-1-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/liquidos-1.avif', alt: 'Sistema de retención de derrames' }
    ]
  },
  'paletizado': {
    principal: '/imagenes/manipuladores-ergonomicos/paletizado-1.avif',
    previews: [
      { thumb: '/imagenes/manipuladores-ergonomicos/paletizado-1-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/paletizado-1.avif', alt: 'Vista principal del paletizado' },
      { thumb: '/imagenes/manipuladores-ergonomicos/paletizado-2-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/paletizado-2.avif', alt: 'Paletizado de cajas de cartón' },
      { thumb: '/imagenes/manipuladores-ergonomicos/paletizado-3-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/paletizado-3.avif', alt: 'Paletizado de sacos' },
      { thumb: '/imagenes/manipuladores-ergonomicos/paletizado-4-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/paletizado-4.avif', alt: 'Manipulador de planchas' }
    ]
  },
  'despaletizado': {
    principal: '/imagenes/manipuladores-ergonomicos/despaletizado-1.avif',
    previews: [
      { thumb: '/imagenes/manipuladores-ergonomicos/despaletizado-1-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/despaletizado-1.avif', alt: 'Despaletizado vista 1' },
      { thumb: '/imagenes/manipuladores-ergonomicos/despaletizado-2-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/despaletizado-2.avif', alt: 'Despaletizado vista 2' },
      { thumb: '/imagenes/manipuladores-ergonomicos/despaletizado-3-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/despaletizado-3.avif', alt: 'Despaletizado vista 3' }
    ]
  },
  'final-linea': {
    principal: '/imagenes/manipuladores-ergonomicos/hero-final-linea.avif',
    previews: [
      { src: '/imagenes/manipuladores-ergonomicos/hero-final-linea.avif', alt: 'Vista principal del sistema de empaque' },
      { src: '/imagenes/manipuladores-ergonomicos/producto-cajas.avif', alt: 'Empaque de cajas' },
      { src: '/imagenes/manipuladores-ergonomicos/producto-equipaje.avif', alt: 'Empaque de productos grandes' },
      { src: '/imagenes/manipuladores-ergonomicos/producto-planchas.avif', alt: 'Empaque de planchas y láminas' }
    ]
  },
  'seguridad-inocuidad': {
    principal: '/imagenes/manipuladores-ergonomicos/hero-manipulacion-inocuidad.avif',
    previews: [
      { src: '/imagenes/manipuladores-ergonomicos/hero-manipulacion-inocuidad.avif', alt: 'Vista principal del sistema de inocuidad' },
      { thumb: '/imagenes/manipuladores-ergonomicos/seguridad-1-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/seguridad-1.avif', alt: 'Manipulación de baldes en cleanroom' },
      { thumb: '/imagenes/manipuladores-ergonomicos/seguridad-2-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/seguridad-2.avif', alt: 'Manipulación hermética de contenedores' },
      { thumb: '/imagenes/manipuladores-ergonomicos/seguridad-3-thumb.avif', full: '/imagenes/manipuladores-ergonomicos/seguridad-3.avif', alt: 'Manipulación con trazabilidad automática' }
    ]
  }
};

/**
 * Inicializa selectores de imágenes con configuración automática por página
 */
function initImageSelectors() {
  // Detectar página actual desde el contenedor principal
  const appContainer = document.querySelector('[data-app]');
  if (!appContainer) return;
  
  const appName = appContainer.getAttribute('data-app');
  const config = SELECTORES_CONFIG[appName];
  
  if (!config) {
    console.warn(`No hay configuración para la aplicación: ${appName}`);
    return;
  }

  // Renderizar contenido del selector
  renderImageSelector(config);
  
  // Inicializar interactividad
  attachSelectorHandlers();
}

/**
 * Renderiza el HTML del selector basado en configuración
 */
function renderImageSelector(config) {
  const selector = document.querySelector('.imagen-selector');
  if (!selector) return;

  const mainImg = selector.querySelector('[data-main-img]');
  const previewGrid = selector.querySelector('[data-preview-grid]');

  if (!mainImg || !previewGrid) return;

  // Establecer imagen principal (usar full si existe)
  mainImg.src = config.principal;
  mainImg.alt = config.previews[0]?.alt || 'Producto';
  mainImg.loading = 'lazy';
  // Hacer mainImg clickeable para abrir modal solo una vez
  mainImg.style.cursor = 'zoom-in';
  mainImg.onclick = function() {
    mostrarModalImagen(mainImg.src, mainImg.alt);
  };

  // Barra de aviso al pie de la imagen principal
  let aviso = selector.querySelector('.imagen-selector__aviso');
  if (!aviso) {
    aviso = document.createElement('div');
    aviso.className = 'imagen-selector__aviso';
    aviso.textContent = 'Haz clic para ver la imagen completa';
    aviso.style.cssText = `
      position: absolute;
      left: 0; right: 0; bottom: 0;
      background: rgba(30,30,30,0.55);
      color: #fff;
      font-size: 1rem;
      padding: 8px 0;
      text-align: center;
      border-radius: 0 0 16px 16px;
      opacity: 0.92;
      pointer-events: none;
      z-index: 2;
      font-family: inherit;
      letter-spacing: 0.02em;
    `;
    // Insertar aviso dentro del contenedor principal de la imagen
    const principalCont = selector.querySelector('.imagen-selector__principal');
    if (principalCont) {
      principalCont.style.position = 'relative';
      principalCont.appendChild(aviso);
    }
  }
  
    // Modal para imagen principal
    function crearModalImagen() {
      // Si ya existe, no crear de nuevo
      if (document.getElementById('imagen-modal')) return;
  
      const modal = document.createElement('div');
      modal.id = 'imagen-modal';
      modal.style.cssText = `
        position: fixed;
        top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(0,0,0,0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.25s;
      `;
  
      const img = document.createElement('img');
      img.style.cssText = 'max-width:90vw; max-height:90vh; border-radius:12px; box-shadow:0 4px 32px #0006;';
      img.id = 'imagen-modal-img';
  
      const closeBtn = document.createElement('button');
      closeBtn.textContent = '×';
      closeBtn.style.cssText = `
        position: absolute;
        top: 24px;
        right: 32px;
        font-size: 2.2rem;
        background: #fff;
        border: none;
        border-radius: 50%;
        width: 48px;
        height: 48px;
        cursor: pointer;
        box-shadow: 0 2px 8px #0003;
        z-index: 10000;
        transition: background 0.2s;
      `;
      closeBtn.addEventListener('mouseenter',()=>closeBtn.style.background='#eee');
      closeBtn.addEventListener('mouseleave',()=>closeBtn.style.background='#fff');
      closeBtn.addEventListener('click', cerrarModalImagen);
  
      modal.appendChild(img);
      modal.appendChild(closeBtn);
      document.body.appendChild(modal);
  
      // Cerrar al hacer click fuera de la imagen
      modal.addEventListener('click', function(e) {
        if (e.target === modal) cerrarModalImagen();
      });
    }
  
    function mostrarModalImagen(src, alt) {
      crearModalImagen();
      const modal = document.getElementById('imagen-modal');
      const img = document.getElementById('imagen-modal-img');
      img.src = src;
      img.alt = alt || '';
      modal.style.opacity = '1';
      modal.style.pointerEvents = 'auto';
    }
  
    function cerrarModalImagen() {
      const modal = document.getElementById('imagen-modal');
      if (modal) {
        modal.style.opacity = '0';
        modal.style.pointerEvents = 'none';
        setTimeout(()=>{
          if (modal.parentNode) modal.parentNode.removeChild(modal);
        }, 250);
      }
    }

  // Generar previews (usar thumb si está disponible y guardar full en data-full)
  previewGrid.innerHTML = '';
  config.previews.forEach((preview) => {
    const item = document.createElement('div');
    item.className = 'imagen-selector__preview-item';

    const img = document.createElement('img');
    img.src = preview.thumb || preview.src || preview.full || config.principal;
    img.alt = preview.alt || '';
    img.loading = 'lazy';
    if (preview.full) img.setAttribute('data-full', preview.full);

    item.appendChild(img);
    previewGrid.appendChild(item);
  });
}

/**
 * Adjunta handlers de interactividad a los selectores
 */
function attachSelectorHandlers() {
  const selectors = document.querySelectorAll('.imagen-selector');

  selectors.forEach((selector) => {
    const mainImage = selector.querySelector('[data-main-img]');
    const previewItems = selector.querySelectorAll('.imagen-selector__preview-item');

    if (mainImage && previewItems.length > 0) {
      // Activar primer preview
      previewItems[0].classList.add('active');

      // Handlers de click en previews
      previewItems.forEach((preview) => {
        preview.addEventListener('click', function (e) {
          e.preventDefault();

          // Remover clase active de todos
          previewItems.forEach((item) => item.classList.remove('active'));

          // Activar preview actual
          this.classList.add('active');

          // Actualizar imagen principal (usar data-full cuando exista)
          const previewImg = this.querySelector('img');
          if (previewImg) {
            const fullSrc = previewImg.getAttribute('data-full') || previewImg.getAttribute('src');
            const newAlt = previewImg.getAttribute('alt');

            // Fade out
            mainImage.style.opacity = '0.5';

            // Cambiar imagen
            setTimeout(() => {
              mainImage.setAttribute('src', fullSrc);
              mainImage.setAttribute('alt', newAlt);
              mainImage.style.opacity = '1';
            }, 150);
          }
        });

        // Soporte de teclado
        preview.addEventListener('keypress', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
          }
        });
      });
    }
  });
}

// Inicializar cuando DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initImageSelectors);
} else {
  initImageSelectors();
}
