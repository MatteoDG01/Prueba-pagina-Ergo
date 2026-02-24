/* ============================================
   PRODUCTOS MANIPULABLES - SCRIPTS COMPARTIDOS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Cargar componentes dinámicamente
    loadComponents();
    // Inicializar interacciones
    initializeBackButton();
});

/**
 * Cargar componentes dinámicamente (contacto y footer)
 */
async function loadComponents() {
    try {
        // Determinar rutas relativas
        const basePath = '../../../';
        
        // Cargar Contacto
        const contactoResponse = await fetch(`${basePath}components/contacto.html`);
        const contactoHTML = await contactoResponse.text();
        const contactoElement = document.getElementById('contacto');
        if (contactoElement) {
            contactoElement.innerHTML = contactoHTML;
        }

        // Cargar Footer
        const footerResponse = await fetch(`${basePath}components/footer.html`);
        const footerHTML = await footerResponse.text();
        const footerElement = document.getElementById('footer');
        if (footerElement) {
            footerElement.innerHTML = footerHTML;
        }
    } catch (error) {
        console.error('Error loading components:', error);
    }
}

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
            'page_path': window.location.pathname,
            'product_type': getProductType()
        });
    }
}

/**
 * Obtener tipo de producto desde URL
 */
function getProductType() {
    const path = window.location.pathname;
    const match = path.match(/productos-manipulables\/([\w-]+)\//);
    return match ? match[1] : 'unknown';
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

/**
 * Analytics: Track CTA clicks
 */
document.addEventListener('click', function(e) {
    if (e.target.matches('a.cta-button')) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'cta_click', {
                'cta_text': e.target.textContent,
                'product_type': getProductType()
            });
        }
    }
});

/**
 * Función global para cargar contacto y desplazarse hasta él
 */
function loadContacto() {
    const contactoElement = document.getElementById('contacto');
    if (contactoElement) {
        contactoElement.scrollIntoView({ behavior: 'smooth' });
    }
}
