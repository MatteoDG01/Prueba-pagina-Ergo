/* ============================================
   MANIPULADOR PARA SACOS - SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar interacciones
    initializeBackButton();
});

/**
 * Inicializar botón de retroceso
 */
function initializeBackButton() {
    const backButton = document.querySelector('.back-button');
    if (backButton) {
        backButton.addEventListener('click', function(e) {
            e.preventDefault();
            const backTo = this.getAttribute('data-back-to');
            if (backTo) {
                // Calcular la ruta relativa
                window.location.href = '../../../' + backTo;
            } else {
                window.history.back();
            }
        });
    }
}

/**
 * Smooth scroll para CTAs internas
 */
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

/**
 * Tracking simple de secciones (si GA4 está disponible)
 */
function trackSectionView(sectionName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'section_view', {
            'section_name': sectionName,
            'page_path': window.location.pathname
        });
    }
}

// Observar secciones para tracking
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionName = entry.target.querySelector('h2')?.textContent || 'unknown';
            trackSectionView(sectionName);
        }
    });
});

// Observar todas las secciones
document.querySelectorAll('section').forEach(section => {
    sectionObserver.observe(section);
});
