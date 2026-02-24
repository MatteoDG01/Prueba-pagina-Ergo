/* ============================================
   DESAFÍOS - IMPACTO - BLOG PAGE SCRIPTS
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

    // Load contacto
    const contactoDiv = document.getElementById('contacto');
    if (contactoDiv) {
        fetch('../../components/contacto.html')
            .then(response => response.text())
            .then(html => contactoDiv.innerHTML = html)
            .catch(error => console.error('Error loading contacto:', error));
    }

    // Load back button
    const backButtonDiv = document.getElementById('back-button');
    if (backButtonDiv) {
        fetch('../../components/back-button.html')
            .then(response => response.text())
            .then(html => backButtonDiv.innerHTML = html)
            .catch(error => console.error('Error loading back button:', error));
    }

    // Load whatsapp
    const whatsappDiv = document.getElementById('whatsapp');
    if (whatsappDiv) {
        fetch('../../components/whatsapp-logo.html')
            .then(response => response.text())
            .then(html => whatsappDiv.innerHTML = html)
            .catch(error => console.error('Error loading whatsapp:', error));
    }
}

// Setup smooth scroll behavior
function setupSmoothScroll() {
    // Any contact buttons should scroll to contacto section
    const contactButtons = document.querySelectorAll('[href="#contacto"]');
    contactButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const contactoSection = document.getElementById('contacto');
            if (contactoSection) {
                contactoSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}
