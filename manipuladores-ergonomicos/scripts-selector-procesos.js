/**
 * Script para manejar el Selector de Procesos Operativos
 * Gestiona las interacciones y navegación del selector
 * Se sincroniza con el hero mediante eventos personalizados
 */

document.addEventListener('DOMContentLoaded', function() {
  const opcionesSelector = document.querySelectorAll('.selector-procesos-opcion');

  // Mapeo de procesos a destinos (desktop - scroll)
  const procesoDestinos = {
    'paletizado': '#features',
    'despaletizado': '#features',
    'final-linea': '#benefits',
    'alimentacion-maquinas': '#benefits',
    'carga-descarga': '#benefits',
    'manipulacion-altura': '#features'
  };

  // Mapeo de procesos a URLs (mobile - navegación)
  const procesoURLs = {
    'paletizado': 'aplicaciones-en-procesos/paletizado/paletizado.html',
    'despaletizado': 'aplicaciones-en-procesos/despaletizado/despaletizado.html',
    'final-linea': 'aplicaciones-en-procesos/final-linea/final-linea.html',
    'alimentacion-maquinas': 'aplicaciones-en-procesos/alimentacion-liquidos/alimentacion-liquidos.html',
    'carga-descarga': 'aplicaciones-en-procesos/alimentacion-polvo/alimentacion-polvo.html',
    'manipulacion-altura': 'aplicaciones-en-procesos/seguridad-inocuidad/seguridad-inocuidad.html'
  };

  /**
   * Detectar si es dispositivo mobile
   */
  function esMobile() {
    return window.matchMedia('(max-width: 768px)').matches;
  }

  /**
   * Actualizar el resaltado del selector según el proceso
   * @param {string} proceso - Identificador del proceso
   */
  function actualizarSelectorResaltado(proceso) {
    opcionesSelector.forEach(opcion => {
      if (opcion.getAttribute('data-proceso') === proceso) {
        opcion.classList.add('activo');
      } else {
        opcion.classList.remove('activo');
      }
    });
  }

  // Agregar listeners a cada opción
  opcionesSelector.forEach(opcion => {
    opcion.addEventListener('click', function(e) {
      e.preventDefault();
      const proceso = this.getAttribute('data-proceso');
      
      // Actualizar el resaltado del selector
      actualizarSelectorResaltado(proceso);
      
      // En mobile: navegar a la página
      // En desktop: hacer scroll a la sección
      if (esMobile()) {
        navegarAPaginaProceso(proceso);
      } else {
        navegarAProceso(proceso);
      }
    });

    // Hacer las opciones accesibles por teclado
    opcion.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });

    // Hacer las tarjetas enfocables
    opcion.setAttribute('role', 'button');
    opcion.setAttribute('tabindex', '0');
  });

  /**
   * Navegar a la página del proceso (mobile)
   * @param {string} proceso - El identificador del proceso
   */
  function navegarAPaginaProceso(proceso) {
    const url = procesoURLs[proceso];
    if (url) {
      window.location.href = url;
    } else {
      console.warn(`URL no encontrada para el proceso: ${proceso}`);
    }
  }

  /**
   * Navegar a la sección correspondiente del proceso (desktop)
   * @param {string} proceso - El identificador del proceso
   */
  function navegarAProceso(proceso) {
    const destino = procesoDestinos[proceso];

    if (destino) {
      // Usar scroll suave hacia la sección
      const elemento = document.querySelector(destino);
      if (elemento) {
        elemento.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Agregar una pequeña animación de destaque
        elemento.style.animation = 'none';
        setTimeout(() => {
          elemento.style.animation = 'fadeIn 0.6s ease-out forwards';
        }, 100);
      }
    } else {
      console.warn(`Destino no encontrado para el proceso: ${proceso}`);
    }
  }

  // Escuchar el evento personalizado cuando el hero cambia mediante los botones
  document.addEventListener('heroProcesoCambiado', function(e) {
    const proceso = e.detail.proceso;
    actualizarSelectorResaltado(proceso);
  });

  // Log para verificar que el script se cargó correctamente
  console.log('Script de Selector de Procesos cargado correctamente');
});
