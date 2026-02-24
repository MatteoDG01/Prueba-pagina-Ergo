/* ============================================
   DESAFÍOS - EMISIONES DE POLVO - SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    loadDynamicContent();
    setupSmoothScroll();
});

// Load dynamic content (header, footer, contacto)
function loadDynamicContent() {
    // Load header
    const headerDiv = document.getElementById('header');
    if (headerDiv) {
        fetch('../../components/header.html')
            .then(response => response.text())
            .then(html => headerDiv.innerHTML = html)
            .catch(error => console.error('Error loading header:', error));
    }

    // Load footer
    const footerDiv = document.getElementById('footer');
    if (footerDiv) {
        fetch('../../components/footer.html')
            .then(response => response.text())
            .then(html => footerDiv.innerHTML = html)
            .catch(error => console.error('Error loading footer:', error));
    }
}

// Smooth scroll to anchor links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
