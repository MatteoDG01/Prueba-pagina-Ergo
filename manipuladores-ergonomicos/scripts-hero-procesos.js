/**
 * Script para manejar el Hero dinámico de Procesos
 * Actualiza el hero según el proceso seleccionado
 * Incluye navegación con botones/flechas y sincronización con selector
 * Optimizado para rendimiento en producción
 */

const heroProcesosData = {
  paletizado: {
    titulo: 'Estación de Paletizado Ergonómica',
    descripcion: 'Soluciones integrales de paletizado que elevan y posicionan pallets de forma segura sin esfuerzo físico. Estación completa con manipuladores TAWI diseñada para apilamiento preciso y seguro.',
    imagen: '../imagenes/manipuladores-ergonomicos/hero-paletizado.avif',
    cta: 'Conoce más',
    enlace: 'aplicaciones-en-procesos/paletizado/paletizado.html'
  },
  despaletizado: {
    titulo: 'Estación de Descarga',
    descripcion: 'Descarga rápida y segura de productos desde camiones abiertos o contenedores. Soluciones ergonómicas que trasladan productos directamente al inicio de línea de producción sin manipulación intermedia.',
    imagen: '../imagenes/manipuladores-ergonomicos/hero-estacion-descarga.avif',
    cta: 'Conoce más',
    enlace: 'aplicaciones-en-procesos/despaletizado/despaletizado.html'
  },
  'final-linea': {
    titulo: 'Final de Línea Optimizado',
    descripcion: 'Empaquetado y manipulación final sin comprometer la ergonomía. Solución integral para acabado de producción.',
    imagen: '../imagenes/manipuladores-ergonomicos/hero-final-linea.avif',
    cta: 'Conoce más',
    enlace: 'aplicaciones-en-procesos/final-linea/final-linea.html'
  },
  'alimentacion-maquinas': {
    titulo: 'Alimentación con Insumos Líquidos',
    descripcion: 'Manipulación precisa de productos líquidos en bobinas durante su introducción a mezcladoras y tanques de producción. Control ergonómico sin derrames ni esfuerzo físico.',
    imagen: '../imagenes/manipuladores-ergonomicos/hero-alimentacion-liquidos.avif',
    cta: 'Conoce más',
    enlace: 'aplicaciones-en-procesos/alimentacion-liquidos/alimentacion-liquidos.html'
  },
  'carga-descarga': {
    titulo: 'Alimentación de Insumos en Polvo',
    descripcion: 'Manipulación especializada de polvos y partículas con particularidades distintas a líquidos. Evita dispersión de polvo, garantiza inocuidad y seguridad en la alimentación de mezcladores y procesos.',
    imagen: '../imagenes/manipuladores-ergonomicos/hero-alimentacion-polvos.avif',
    cta: 'Conoce más',
    enlace: 'aplicaciones-en-procesos/alimentacion-polvo/alimentacion-polvo.html'
  },
  'manipulacion-altura': {
    titulo: 'Manipulación con Requerimientos de Seguridad e Inocuidad',
    descripcion: 'Equipos diseñados para entornos alimentarios y farmacéuticos. Manipuladores higiénicos en acero inoxidable, compatibles con normativas de inocuidad y seguridad alimentaria, ideales para zonas de trabajo con altos estándares de limpieza.',
    imagen: '../imagenes/manipuladores-ergonomicos/hero-manipulacion-inocuidad.avif',
    cta: 'Conoce más',
    enlace: 'aplicaciones-en-procesos/seguridad-inocuidad/seguridad-inocuidad.html'
  }
};

// Array de procesos disponibles en orden
const procesosDisponibles = [
  'paletizado',
  'despaletizado',
  'final-linea',
  'alimentacion-maquinas',
  'carga-descarga',
  'manipulacion-altura'
];

// Variable para rastrear el proceso actual
let procesoActual = 'paletizado';

/**
 * Actualiza el hero con los datos del proceso seleccionado
 * @param {string} proceso - Identificador del proceso
 * @param {boolean} dispararEvento - Si debe dispararse un evento para otros scripts
 */
function actualizarHero(proceso, dispararEvento = true) {
  const data = heroProcesosData[proceso];
  if (!data) return;

  procesoActual = proceso;

  const heroTitulo = document.getElementById('heroTitulo');
  const heroDescripcion = document.getElementById('heroDescripcion');
  const heroCta = document.getElementById('heroCta');
  const heroImagen = document.querySelector('.hero-procesos-imagen');

  // Agregar clase de transición
  if (heroImagen) {
    heroImagen.classList.remove('hero-transition-in');
    void heroImagen.offsetWidth; // Reflow para reiniciar animación
    heroImagen.classList.add('hero-transition-in');
  }

  if (heroTitulo) {
    heroTitulo.textContent = data.titulo;
  }

  if (heroDescripcion) {
    heroDescripcion.textContent = data.descripcion;
  }

  if (heroCta) {
    heroCta.textContent = data.cta;
    heroCta.href = data.enlace;
  }

  if (heroImagen) {
    // Usar background-image con fallback a color degradado
    heroImagen.style.backgroundImage = `linear-gradient(135deg, rgba(30, 64, 175, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%), url('${data.imagen}')`;
    heroImagen.style.backgroundColor = '#f0f4f8';
  }

  // Guardar el proceso actual en localStorage
  localStorage.setItem('ultimoProceso', proceso);

  // Disparar evento personalizado si es necesario
  if (dispararEvento) {
    const evento = new CustomEvent('heroProcesoCambiado', {
      detail: { proceso: proceso }
    });
    document.dispatchEvent(evento);
  }
}

/**
 * Navegar al siguiente proceso
 */
function irAlSiguiente() {
  const indiceActual = procesosDisponibles.indexOf(procesoActual);
  const siguienteIndice = (indiceActual + 1) % procesosDisponibles.length;
  actualizarHero(procesosDisponibles[siguienteIndice]);
}

/**
 * Navegar al proceso anterior
 */
function irAlAnterior() {
  const indiceActual = procesosDisponibles.indexOf(procesoActual);
  const anteriorIndice = (indiceActual - 1 + procesosDisponibles.length) % procesosDisponibles.length;
  actualizarHero(procesosDisponibles[anteriorIndice]);
}

/**
 * Inicializa el script cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', function() {
  // Obtener proceso inicial (paletizado por defecto)
  const procesoInicial = localStorage.getItem('ultimoProceso') || 'paletizado';
  actualizarHero(procesoInicial, false);

  // Agregar listeners a los botones de navegación
  const btnPrev = document.querySelector('.hero-procesos-nav-prev');
  const btnNext = document.querySelector('.hero-procesos-nav-next');

  if (btnPrev) {
    btnPrev.addEventListener('click', irAlAnterior);
  }

  if (btnNext) {
    btnNext.addEventListener('click', irAlSiguiente);
  }

  // Agregar listeners a los selectores
  const opcionesSelector = document.querySelectorAll('.selector-procesos-opcion');

  opcionesSelector.forEach(opcion => {
    opcion.addEventListener('click', function() {
      const proceso = this.getAttribute('data-proceso');
      actualizarHero(proceso);

      // Scroll suave al hero (opcional)
      const heroSection = document.getElementById('hero-procesos');
      if (heroSection) {
        heroSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  console.log('Hero Procesos cargado correctamente');
});

