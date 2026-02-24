// catalogo.js - Scripts específicos para la página de catálogo

// Rastrear vista de página en Google Analytics
if (typeof gtag !== 'undefined') {
    gtag('event', 'page_view', {
        'page_title': 'Catálogo piFLOW',
        'page_path': '/catalogo/'
    });
}

// Rastrear clics en productos
document.querySelectorAll('.producto-card__cta').forEach((link, index) => {
    link.addEventListener('click', function(e) {
        const productName = this.closest('.producto-card').querySelector('.producto-card__title').textContent;
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'product_click', {
                'product_name': productName,
                'product_index': index + 1
            });
        }
    });
});

// Rastrear scroll en la página de catálogo
let scrollTracked = {};
window.addEventListener('scroll', () => {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    
    // Rastrear a 25%, 50%, 75% de scroll
    [25, 50, 75].forEach(percent => {
        if (scrollPercentage >= percent && !scrollTracked[percent]) {
            scrollTracked[percent] = true;
            
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    'scroll_depth': percent + '%',
                    'page': 'catalogo'
                });
            }
        }
    });
});
