/* ============================================
   CLUSTER TOPIC PAGES - SCRIPTS REUTILIZABLES
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar GA4 para esta página cluster
    initializeClusterTracking();
    
    // Inicializar efectos interactivos
    initializeInteractiveElements();
    
    // Cargar componentes dinámicos
    loadDynamicComponents();
});

/**
 * Tracking de Google Analytics 4 para página Cluster
 */
function initializeClusterTracking() {
    // Obtener nombre del cluster desde URL o title
    const pathParts = window.location.pathname.split('/');
    const clusterName = pathParts[pathParts.length - 2] || 'unknown';
    const pageTitle = document.querySelector('h1')?.textContent || 'Cluster Page';
    
    // Track page view
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            'page_title': pageTitle,
            'page_path': window.location.pathname,
            'cluster_type': clusterName
        });
    }
    
    // Track scroll depth
    trackScrollDepth(clusterName);
    
    // Track CTA clicks
    trackCTAClicks(clusterName);
    
    // Track form submissions (si existen)
    trackFormSubmissions(clusterName);
}

/**
 * Rastrear profundidad de scroll
 */
function trackScrollDepth(clusterName) {
    let scrollTracked = {
        '25': false,
        '50': false,
        '75': false,
        '100': false
    };
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        if (scrollPercent >= 25 && !scrollTracked['25']) {
            trackEvent('scroll_depth', {
                'depth': '25%',
                'cluster_type': clusterName
            });
            scrollTracked['25'] = true;
        }
        
        if (scrollPercent >= 50 && !scrollTracked['50']) {
            trackEvent('scroll_depth', {
                'depth': '50%',
                'cluster_type': clusterName
            });
            scrollTracked['50'] = true;
        }
        
        if (scrollPercent >= 75 && !scrollTracked['75']) {
            trackEvent('scroll_depth', {
                'depth': '75%',
                'cluster_type': clusterName
            });
            scrollTracked['75'] = true;
        }
        
        if (scrollPercent >= 100 && !scrollTracked['100']) {
            trackEvent('scroll_depth', {
                'depth': '100%',
                'cluster_type': clusterName
            });
            scrollTracked['100'] = true;
        }
    });
}

/**
 * Rastrear clics en CTA
 */
function trackCTAClicks(clusterName) {
    // Track "Solicitar Cotización" buttons
    document.querySelectorAll('.cluster-cta .btn-primary').forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            trackEvent('cta_click', {
                'cta_text': this.textContent.trim(),
                'cluster_type': clusterName,
                'cta_position': 'bottom-cta'
            });
        });
    });
    
    // Track case study cards clicks
    document.querySelectorAll('.case-card').forEach((card, index) => {
        card.addEventListener('click', function(e) {
            const caseTitle = this.querySelector('h3')?.textContent || 'Unknown Case';
            trackEvent('case_study_view', {
                'case_name': caseTitle,
                'cluster_type': clusterName,
                'case_index': index + 1
            });
        });
    });
}

/**
 * Rastrear envío de formularios
 */
function trackFormSubmissions(clusterName) {
    document.querySelectorAll('form').forEach((form, index) => {
        form.addEventListener('submit', function(e) {
            const formName = form.getAttribute('name') || form.getAttribute('id') || `form_${index}`;
            
            trackEvent('form_submit', {
                'form_name': formName,
                'cluster_type': clusterName
            });
        });
    });
}

/**
 * Función helper para trackear eventos
 */
function trackEvent(eventName, parameters = {}) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, parameters);
    }
}

/**
 * Inicializar elementos interactivos
 */
function initializeInteractiveElements() {
    // Animar características cuando aparecen en viewport
    const cards = document.querySelectorAll('.caracteristica-card, .case-card');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                }
            });
        }, { threshold: 0.1 });
        
        cards.forEach(card => observer.observe(card));
    }
    
    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Cargar componentes dinámicos (header, footer, etc.)
 */
function loadDynamicComponents() {
    // Cargar header
    const headerContainer = document.getElementById('header');
    if (headerContainer) {
        fetch('../../components/header.html')
            .then(response => response.text())
            .then(html => headerContainer.innerHTML = html)
            .catch(err => console.log('Header not found - using static header'));
    }
    
    // Cargar footer
    const footerContainer = document.getElementById('footer');
    if (footerContainer) {
        fetch('../../components/footer.html')
            .then(response => response.text())
            .then(html => footerContainer.innerHTML = html)
            .catch(err => console.log('Footer not found - using static footer'));
    }
    
    // Cargar WhatsApp
    const whatsappContainer = document.getElementById('whatsapp-container');
    if (whatsappContainer) {
        fetch('../../components/whatsapp-logo.html')
            .then(response => response.text())
            .then(html => whatsappContainer.innerHTML = html)
            .catch(err => console.log('WhatsApp component not found'));
    }
    
    // Cargar Contacto
    const contactoContainer = document.getElementById('contacto');
    if (contactoContainer) {
        fetch('../../components/contacto.html')
            .then(response => response.text())
            .then(html => contactoContainer.innerHTML = html)
            .catch(err => console.log('Contacto not found'));
    }
}

/**
 * Agregar animación fadeInUp al CSS dinámicamente
 */
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

/* ============================================
   CARRUSEL DE GALERÍA
   ============================================ */

let currentSlide = 0;

function moveCarousel(direction) {
    const track = document.getElementById('carouselTrack');
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (!track || slides.length === 0) return;
    
    currentSlide += direction;
    
    // Wrap around
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }
    
    // Move track
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function goToSlide(index) {
    const track = document.getElementById('carouselTrack');
    const dots = document.querySelectorAll('.dot');
    
    currentSlide = index;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

/**
 * Setup email share link with current page URL
 */
function setupEmailShare() {
    const shareEmailLink = document.querySelector('.share-email');
    if (shareEmailLink) {
        const pageUrl = window.location.href;
        shareEmailLink.href = `mailto:?body=${encodeURIComponent(pageUrl)}`;
        shareEmailLink.addEventListener('click', function(e) {
            // Allow default mailto behavior
        });
    }
}

// Initialize email share when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupEmailShare();
});

/* ============================================
   EXPORTAR PARA USO GLOBAL
   ============================================ */

window.clusterTracking = {
    trackEvent: trackEvent,
    trackCTAClick: function(ctaName) {
        const clusterName = window.location.pathname.split('/')[window.location.pathname.split('/').length - 2];
        trackEvent('cta_click', {
            'cta_text': ctaName,
            'cluster_type': clusterName
        });
    }
};
