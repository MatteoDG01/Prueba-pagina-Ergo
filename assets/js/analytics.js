// Google Analytics 4 - piFLOW
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXXXXX'); // ⚠️ REEMPLAZA CON TU ID DE GA4

// Función para rastrear eventos personalizados
function trackEvent(event_name, parameters = {}) {
  gtag('event', event_name, parameters);
}

// Eventos comunes a rastrear
// Ejemplos de uso:
// trackEvent('descarga_pdf', {file_name: 'catalogo.pdf'});
// trackEvent('cluster_topic_view', {topic: 'sanitario'});
// trackEvent('solicitar_cotizacion', {product: 'piflow'});
// trackEvent('seccion_vista', {seccion: 'beneficios'});
