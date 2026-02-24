/* ═══════════════════════════════════════════════════════════════
   COMPONENTES LOADER - APLICACIONES EN PROCESOS
   ═══════════════════════════════════════════════════════════════ */

async function loadComponents() {
  try {
    // Determinar rutas relativas
    const basePath = '../../../';
    
    // Cargar Header
    const headerResponse = await fetch(`${basePath}components/header.html`);
    const headerHTML = await headerResponse.text();
    const headerElement = document.getElementById('header');
    if (headerElement) {
      headerElement.innerHTML = headerHTML;
      initMenuHamburguesa();
    }

    // Cargar Back Button (personalizado)
    const backButtonResponse = await fetch(`${basePath}components/back-button.html`);
    const backButtonHTML = await backButtonResponse.text();
    const backButtonContainer = document.querySelector('.back-button-container');
    if (backButtonContainer) {
      backButtonContainer.innerHTML = backButtonHTML;
      // Override el onclick para ir a manipuladores-ergonomicos.html
      const backBtn = backButtonContainer.querySelector('.back-button');
      if (backBtn) {
        backBtn.onclick = () => {
          window.location.href = '../../manipuladores-ergonomicos.html';
        };
      }
    }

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

/* Menu Hamburguesa */
function initMenuHamburguesa() {
  const menuHamburguesa = document.querySelector('.menu-hamburguesa');
  const menuNavegacion = document.getElementById('menu-navegacion');
  
  if (menuHamburguesa && menuNavegacion) {
    menuHamburguesa.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
      menuNavegacion.classList.toggle('active');
    });

    // Cerrar menú al hacer click en un enlace
    const menuLinks = menuNavegacion.querySelectorAll('a');
    menuLinks.forEach(link => {
      link.addEventListener('click', function() {
        menuHamburguesa.setAttribute('aria-expanded', 'false');
        menuNavegacion.classList.remove('active');
      });
    });
  }
}

/* Función global para cargar contacto y desplazarse hasta él */
function loadContacto() {
  const contactoElement = document.getElementById('contacto');
  if (contactoElement) {
    contactoElement.scrollIntoView({ behavior: 'smooth' });
  }
}

/* Cargar componentes cuando DOM esté listo */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadComponents);
} else {
  loadComponents();
}
