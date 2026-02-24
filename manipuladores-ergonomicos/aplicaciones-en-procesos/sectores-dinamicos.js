/**
 * Sectores Dinámicos - Aplicaciones Verificadas
 * Renderiza dinámicamente la sección de aplicaciones por página
 */

const SECTORES_CONFIG = {
  'paletizado': {
    titulo: 'Aplicaciones en Diferentes Sectores',
    items: [
      {
        titulo: 'Manufactura Industrial',
        descripcion: 'Paletizado de productos terminados, componentes automotrices, electrodomésticos y bienes de consumo en líneas de producción de medio y alto volumen. Eliminamos cuellos de botella en empaque final, sincronizándonos perfectamente con velocidad de línea sin necesidad de automatización completa.',
        tags: '#manufactura #industrial #produccion #lineas #empaque #paletizado-productos #sku',
        expandible: true
      },
      {
        titulo: 'Automoción',
        descripcion: 'Manipulación de componentes automotrices de geometría compleja: paneles, parachoques, parabrisas, tapizados y bastidores. Nuestras herramientas personalizadas permiten sujeción segura sin riesgo de rayado o deformación, con capacidad de rotación para posicionamiento ergonómico en línea.',
        tags: '#automocion #componentes #automotriz #carroceria #ensamble #JIT',
        expandible: true
      },
      {
        titulo: 'Alimentos y Bebidas',
        descripcion: 'Manipuladores en acero inoxidable con diseño higiénico para paletizado en plantas lácteas, cárnicas, de bebidas y procesamiento. Compatible con protocolos de limpieza frecuente en ambientes húmedos. Cambio rápido de herramientas para múltiples formatos de empaque, minimizando contaminación cruzada.',
        tags: '#alimentos #bebidas #higiene #acero-inoxidable #lacteos #carnicos #procesamiento',
        expandible: true
      },
      {
        titulo: 'Farmacéutica y Química',
        descripcion: 'Configuraciones en acero inoxidable para cleanrooms certificados IP65 y sistemas ATEX para atmósferas explosivas. Manejo seguro de bidones, contenedores químicos e insumos farmacéuticos. Agarres de presión controlada previenen deformación y fugas, garantizando trazabilidad estricta.',
        tags: '#farmaceutica #quimica #cleanroom #atex #inoxidable #trazabilidad #controlado',
        expandible: true
      },
      {
        titulo: 'Construcción e Insumos Industriales',
        descripcion: 'Manipulación de sacos de cemento, bolsas de agregados, bidones de aditivos y ferretería pesada. Capacidad de hasta 270 kg elimina completamente el levantamiento manual en productos de alta densidad. Configuraciones robustas para ambientes industriales exigentes con polvo y condiciones severas.',
        tags: '#construccion #insumos-industriales #sacos #cemento #agregados #distribucion-industrial',
        expandible: true
      },
      {
        titulo: 'Retail y Comercio Mayorista',
        descripcion: 'Paletizado y despaletizado en tiendas de autoservicio, clubes de precio y operaciones cash & carry. Versatilidad para manejar cartón, plástico termoformado, madera y empaques mixtos sin cambio de herramientas. Ideal para reabastecimiento de piso con máxima flexibilidad operacional.',
        tags: '#retail #comercio-mayorista #reabastecimiento #cash-carry #logistica-interna #mercancia-general',
        expandible: true
      }
    ]
  },
  'alimentacion-polvo': {
    titulo: 'Aplicaciones Verificadas',
    items: [
      {
        titulo: 'Farmacéutica y Química',
        descripcion: 'Manejo de sacos con polvos químicos en entornos ATEX. Hempel y Jotun Paints utilizan soluciones TAWI para manejo seguro de materiales en polvo y líquidos en sus plantas.'
      },
      {
        titulo: 'Alimentos y Bebidas',
        descripcion: 'Elevadores en acero inoxidable para manejo higiénico de harinas, especias, aditivos y pre-mezclas. Rockwool Belgium y Clarebout son ejemplos de clientes que han integrado elevadores TAWI en sus líneas de producción con resultados comprobados.'
      },
      {
        titulo: 'Manufactura Industrial',
        descripcion: 'Alimentación de líneas de producción con materias primas en polvo de forma sincronizada y sin interrupciones'
      },
    ]
  },
  'alimentacion-liquidos': {
    titulo: 'Aplicaciones Verificadas',
    items: [
      {
        titulo: 'Farmacéutica y Química',
        descripcion: 'Sistemas certificados ATEX para manejo de productos inflamables, solventes y químicos especiales. Jotun Paints y Hempel utilizan soluciones TAWI en sus plantas para manejo de tambores con sustancias de alto riesgo.'
      },
      {
        titulo: 'Alimentos y Bebidas',
        descripcion: 'Elevadores en acero inoxidable para manejo higiénico de contenedores con aceites, jugos y otros líquidos alimentarios.'
      },
      {
        titulo: 'Manufactura Industrial',
        descripcion: 'Transferencia de lubricantes, aditivos y fluidos de proceso con control y seguridad en cada operación.'
      },
      {
        titulo: 'Manufactura Industrial',
        descripcion: 'Transferencia de lubricantes, aditivos y fluidos de proceso con control y seguridad en cada operación.'
      }
    ]
  },
  'despaletizado': {
    titulo: 'Aplicaciones Verificadas',
    items: [
      {
        titulo: 'Retail y Comercio Mayorista',
        descripcion: 'Descarga de grandes volúmenes de pallets diarios. Optimiza recepción e inspección. Compatible con cross-docking. Utilizado en aeropuertos como Heathrow para manejo de equipaje a alta frecuencia.'
      },
      {
        titulo: 'Logística',
        descripcion: 'Alimenta líneas de picking con la velocidad crítica que demandan ventanas same-day/next-day. Yusen Logistics, con 631 centros de distribución en 47 países, utiliza soluciones TAWI para reducir tiempos y costos de descarga.'
      },
      {
        titulo: 'Alimentos y Bebidas',
        descripcion: 'Versiones en acero inoxidable disponibles para industrias con requisitos de higiene. Manejo de bloques de queso, cartones de leche, cajas de vino y productos similares sin comprometer la integridad del producto.'
      },
      {
        titulo: 'Manufactura Industrial',
        descripcion: 'Descarga de componentes y materias primas sincronizada con la demanda de líneas de producción. Compatible con metodologías JIT. Disponible en versiones ATEX para entornos con riesgo de explosión.'
      }
    ]
  },
  'final-linea': {
    titulo: 'Aplicaciones Verificadas',
    items: [
      {
        titulo: 'Retail y Comercio Mayorista',
        descripcion: 'Empaque final y preparación de pedidos con velocidad y cuidado del producto. Ideal para operaciones de e-commerce y fulfillment. <a href="https://www.youtube.com/watch?v=HCdaVeKtNJA" target="_blank" style="color: #FFD700; text-decoration: underline; font-weight: bold;">Utilizado por empresas como DHL en sus centros de distribución</a> para garantizar velocidad y calidad en el empaque final.'
      },
      {
        titulo: 'Farmacéutica y Química',
        descripcion: 'Versiones ATEX disponibles para entornos con materiales inflamables o regulaciones especiales. Elevadores en acero inoxidable para cleanrooms.'
      },
      {
        titulo: 'Alimentos y Bebidas',
        descripcion: 'Versiones en acero inoxidable para entornos con altos requisitos de higiene. Manejo de cajas, bloques, tambores y más sin comprometer la inocuidad.'
      },
      {
        titulo: 'Manufactura Industrial',
        descripcion: 'Empaque de componentes pesados o voluminosos. Sincronización con demanda de línea sin depender de la capacidad física del equipo.'
      }
    ]
  },
  'seguridad-inocuidad': {
    titulo: 'Aplicaciones Verificadas por Sector',
    items: [
      {
        titulo: 'Farmacéutica',
        descripcion: 'APIs, productos esterilizados. USP, Ph.Eur, FDA 21 CFR Part 11. Trazabilidad integrada.'
      },
      {
        titulo: 'Alimentos e Ingredientes',
        descripcion: 'ISO 22000, HACCP, FSMA. Trazabilidad completa de lote. Cero riesgo microbiológico.'
      },
      {
        titulo: 'Dispositivos Médicos',
        descripcion: 'ISO 13485, esterilidad garantizada. Documentación para auditoría regulatoria.'
      },
      {
        titulo: 'Cosméticos y Químicos',
        descripcion: 'GMP compliance, seguridad de fórmulas. Trazabilidad de lote. Cumplimiento regulatorio.'
      }
    ]
  }
};

/**
 * Inicializa sectores dinámicos
 */
function initSectoresDinamicos() {
  const appContainer = document.querySelector('[data-app]');
  if (!appContainer) return;

  const appName = appContainer.getAttribute('data-app');
  const config = SECTORES_CONFIG[appName];

  if (!config) {
    console.warn(`No hay configuración de sectores para: ${appName}`);
    return;
  }

  renderSectoresSection(config, appName);
}

/**
 * Renderiza la sección de sectores
 */
function renderSectoresSection(config, appName) {
  const container = document.querySelector('[data-sectores-dinámicos]');
  if (!container) return;

  let html = `<section class="aplicaciones-industrias">
    <h2>${config.titulo}</h2>
    <div class="industrias-grid">`;

  // Relación de imágenes 1:1 para cada sector (puedes cambiar los nombres de archivo según tus imágenes)
  const sectorImages = {
    'Manufactura Industrial': '../../../imagenes/manipuladores-ergonomicos/industria-manufactura.avif',
    'Automoción': '../../../imagenes/manipuladores-ergonomicos/industria-automocion.avif',
    'Alimentos y Bebidas': '../../../imagenes/manipuladores-ergonomicos/industria-alimentos.avif',
    'Farmacéutica y Química': '../../../imagenes/manipuladores-ergonomicos/industria-farmaceutica.avif',
    'Construcción e Insumos Industriales': '../../../imagenes/manipuladores-ergonomicos/industria-construccion.avif',
    'Retail y Comercio Mayorista': '../../../imagenes/manipuladores-ergonomicos/industria-retail.avif',
    'Logística': '../../../imagenes/manipuladores-ergonomicos/industria-logistica.avif',
    'Electrónica y Componentes': '../../../imagenes/manipuladores-ergonomicos/industria-electronica.avif'
  };

  config.items.forEach((item) => {
    const imgSrc = sectorImages[item.titulo] || '../../imagenes/manipuladores-ergonomicos/hero-paletizado.avif';
    html += `
      <div class="industria-card"${item.tags ? ` data-tags="${item.tags}"` : ''}>
        <div class="industria-card__img-wrap"><img src="${imgSrc}" alt="${item.titulo}" class="industria-card__img" style="aspect-ratio:1/1;object-fit:cover;width:100%;border-radius:10px 10px 0 0;"></div>
        <button class="industria-card__header" onclick="toggleIndustria(this)">
          <h3>${item.titulo}</h3>
        </button>
        <p class="industria-card__content" style="display: none;">${item.descripcion}</p>
      </div>`;
  });

  html += `
    </div>
  </section>`;

  container.innerHTML = html;
}

// Inicializar cuando DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSectoresDinamicos);
} else {
  initSectoresDinamicos();
}
