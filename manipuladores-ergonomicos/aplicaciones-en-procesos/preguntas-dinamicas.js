/**
 * Configuración de Preguntas Frecuentes por Aplicación
 * Renderizado dinámico centralizando todas las QA
 */

const PREGUNTAS_CONFIG = {
    'paletizado': {
        titulo: 'Preguntas Frecuentes',
        items: [
            { 
                pregunta: '¿Funciona con todos nuestros tipos de cargas?',
                respuesta: 'Compatible con la mayoría de materiales y formatos estándar. Te recomendamos una evaluación in situ para confirmar que se adapta a tus necesidades específicas.'
            },
            { 
                pregunta: '¿Cuánto tiempo de capacitación necesita nuestro equipo?',
                respuesta: 'Muy intuitivo. Capacitación básica en pocas horas, y tus operarios estarán a máxima productividad desde el primer día.'
            },
            { 
                pregunta: '¿Cuáles son los costos de operación?',
                respuesta: 'Costos muy bajos. Compatible con infraestructura estándar. El sistema prácticamente se paga a sí mismo con la productividad generada.'
            },
            { 
                pregunta: '¿Cuánto tiempo toma implementar?',
                respuesta: 'Desde evaluación hasta operación: típicamente 4-8 semanas. Trabajamos rápido para que empieces a ver resultados cuanto antes.'
            },
            { 
                pregunta: '¿Cuál es el tiempo de retorno de inversión?',
                respuesta: 'La mayoría de nuestros clientes recuperan su inversión en el primer año. Los beneficios adicionales en satisfacción laboral y retención de equipo son un plus.'
            },
            { 
                pregunta: '¿Qué tipo de mantenimiento requiere?',
                respuesta: 'Mínimo y sencillo. Inspecciones básicas periódicas. Sistema robusto diseñado para disponibilidad operacional confiable.'
            }
        ]
    },
    'alimentacion-polvo': {
        titulo: 'Preguntas Técnicas Frecuentes',
        items: [
            { 
                pregunta: '¿Funciona con diferentes tipos de sacos y contenedores?',
                respuesta: 'Sí. Las ventosas y herramientas TAWI se adaptan según el tipo de empaque, tamaño y material del saco o contenedor. Ofrecemos soluciones personalizadas para garantizar un agarre seguro y eficiente.'
            },
            { 
                pregunta: '¿Es apto para entornos con riesgo de explosión por polvo?',
                respuesta: 'Sí. TAWI ofrece sistemas certificados ATEX para zonas 1, 2, 21 y 22, diseñados específicamente para entornos con polvos combustibles.'
            },
            { 
                pregunta: '¿Se puede usar en industrias con requisitos de higiene estrictos?',
                respuesta: 'Sí. Los elevadores y sistemas de grúa en acero inoxidable están diseñados para industrias alimentarias y farmacéuticas con altas exigencias sanitarias.'
            },
            { 
                pregunta: '¿Qué mantenimiento requiere?',
                respuesta: 'Los sistemas TAWI son fáciles de instalar y requieren poco mantenimiento. La bomba de accionamiento directo minimiza la fricción y el desgaste para garantizar operaciones continuas.'
            },
            { 
                pregunta: '¿Cómo sé qué configuración es la adecuada para mi proceso?',
                respuesta: 'Cada planta tiene requerimientos distintos de seguridad, layout y tipo de insumo. Nuestro equipo puede analizar tu operación y recomendarte la solución más adecuada. Contáctanos y con gusto te asesoramos.'
            }
        ]
    },
    'alimentacion-liquidos': {
        titulo: 'Preguntas Técnicas Frecuentes',
        items: [
            { 
                pregunta: '¿Funciona con químicos corrosivos o inflamables?',
                respuesta: 'Sí. Ofrecemos sistemas en acero inoxidable y versiones certificadas ATEX para entornos con sustancias peligrosas o inflamables. Contáctanos para evaluar la compatibilidad con tu producto específico.'
            },
            { 
                pregunta: '¿Se puede usar en entornos con requisitos de higiene estrictos?',
                respuesta: 'Sí. Los elevadores y sistemas de grúa en acero inoxidable están diseñados para industrias con altas exigencias sanitarias, incluyendo alimentaria y farmacéutica.'
            },
            { 
                pregunta: '¿Cómo se inclina o voltea el contenedor?',
                respuesta: 'Los elevadores TAWI incluyen herramientas específicas para tambores y bidones que permiten inclinarlos de forma gradual y controlada, sin esfuerzo físico para el operario.'
            },
            { 
                pregunta: '¿Qué mantenimiento requiere?',
                respuesta: 'Los sistemas TAWI son fáciles de instalar y requieren poco mantenimiento. La bomba de accionamiento directo minimiza la fricción y el desgaste para garantizar operaciones continuas.'
            },
            { 
                pregunta: '¿Cómo sé qué configuración es la correcta para mi operación?',
                respuesta: 'Cada planta tiene sus propios requerimientos de seguridad, layout y tipo de contenedor. Nuestro equipo puede analizar tu operación y recomendarte la solución más adecuada. Contáctanos y con gusto te asesoramos.'
            }
        ]
    },
    'despaletizado': {
        titulo: 'Preguntas Frecuentes',
        items: [
            {
                pregunta: '¿Daña el empaque?',
                respuesta: 'No. Los elevadores TAWI utilizan ventosas personalizadas según el tipo de mercancía, distribuyendo la presión de forma uniforme para no dañar cajas, bolsas ni otros empaques.'
            },
            {
                pregunta: '¿Funciona con diferentes tipos de carga?',
                respuesta: 'Sí. Los elevadores TAWI manejan una gran variedad de mercancías de distintos tamaños, formas y pesos. Las ventosas se seleccionan y adaptan según el tipo de superficie y material a levantar.'
            },
            {
                pregunta: '¿Qué mantenimiento requiere?',
                respuesta: 'Los elevadores TAWI son fáciles de instalar y requieren poco mantenimiento. La bomba de accionamiento directo minimiza la fricción y el desgaste innecesario para garantizar operaciones continuas.'
            },
            {
                pregunta: '¿Integración con sistemas de gestión de almacén?',
                respuesta: 'Cada operación tiene requerimientos distintos. Nuestro equipo puede asesorarte sobre las opciones disponibles y la mejor configuración para tus necesidades. Contáctanos y con gusto te orientamos.'
            }
        ]
    },
    'final-linea': {
        titulo: 'Preguntas Técnicas Frecuentes',
        items: [
            { 
                pregunta: '¿Funciona con productos frágiles o de diferentes tamaños?',
                respuesta: 'Sí. Las ventosas se personalizan según el tipo de producto y superficie. TAWI ofrece una amplia selección de herramientas para manejar desde pequeñas cajas hasta paneles y tambores de gran tamaño.'
            },
            { 
                pregunta: '¿Se puede usar en entornos con requisitos de higiene?',
                respuesta: 'Sí. Ofrecemos elevadores y sistemas en acero inoxidable diseñados para industrias con altas exigencias sanitarias, incluyendo alimentos y farmacéutica.'
            },
            { 
                pregunta: '¿Funciona en entornos con materiales peligrosos o inflamables?',
                respuesta: 'Sí. ERGOSISTEM dispone de sistemas certificados ATEX para zonas con regulaciones especiales. Contáctanos y te asesoramos según los requerimientos de tu planta.'
            },
            { 
                pregunta: '¿Qué mantenimiento requiere?',
                respuesta: 'Los elevadores TAWI son fáciles de instalar y requieren poco mantenimiento. La bomba de accionamiento directo minimiza la fricción y el desgaste para garantizar operaciones continuas.'
            },
            { 
                pregunta: '¿Cómo sé qué configuración es la adecuada para mi línea?',
                respuesta: 'Cada línea de producción tiene sus propias particularidades. Nuestro equipo puede analizar tu operación y recomendarte la solución más adecuada. Contáctanos y con gusto te asesoramos.'
            }
        ]
    },
    'seguridad-inocuidad': {
        titulo: 'Preguntas de Cumplimiento Normativo',
        items: [
            { 
                pregunta: '¿Cumple FDA 21 CFR Part 11?',
                respuesta: 'Sí. Registros electrónicos con firma digital, auditoría trail completo, encriptación y backup automático.'
            },
            { 
                pregunta: '¿Incluye validación IQ/OQ/PQ?',
                respuesta: 'Sí. Protocolo completo según GAMP 5 e estándares internacionales incluido.'
            },
            { 
                pregunta: '¿Qué normativas cubre?',
                respuesta: 'FDA, EMA, ISO 13485, ISO 22000, HACCP, GMP, USP, Ph.Eur. Compatible con regulaciones locales.'
            },
            { 
                pregunta: '¿Simplifica auditoría?',
                respuesta: 'Totalmente. Documentación automática completa. Trazabilidad. Reportes pre-auditoría. Auditoría trail. Zero gaps.'
            },
            { 
                pregunta: '¿Cuánto tarda la validación?',
                respuesta: 'Típicamente 4-6 semanas. Incluye diseño de protocolo, ejecución, análisis. Dependiente de complejidad del proceso.'
            }
        ]
    }
};

function initPreguntasDinamicas() {
    // Detectar la aplicación actual desde el data-app del contenedor
    const container = document.querySelector('[data-app]');
    if (!container) return;

    const appName = container.getAttribute('data-app');
    const config = PREGUNTAS_CONFIG[appName];

    if (!config) return;

    // Buscar placeholder para preguntas dinámicas
    const placeholder = document.querySelector('[data-preguntas-dinámicas]');
    if (!placeholder) return;

    renderPreguntasSection(config);
}

function renderPreguntasSection(config) {
    let html = `<section class="aplicaciones-qa">
        <h3 class="aplicaciones-qa__title">${config.titulo}</h3>`;

    config.items.forEach(item => {
        html += `<div class="qa-item">
            <button class="qa-item__question" onclick="toggleQA(this)">${item.pregunta}</button>
            <div class="qa-item__answer" style="display: none;">${item.respuesta}</div>
        </div>`;
    });

    html += `</section>`;

    const placeholder = document.querySelector('[data-preguntas-dinámicas]');
    placeholder.innerHTML = html;
}

// Inicializar cuando DOM esté listo
document.addEventListener('DOMContentLoaded', initPreguntasDinamicas);
