// global.js - Código JavaScript compartido para todas las páginas principales de ERGOSISTEM S.A.C.

// Función para cargar componentes con reintentos - OPTIMIZED (Parallelized)
function loadComponent(elementId, primaryPath, fallbackPath) {
  return fetch(primaryPath)
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.text();
    })
    .then(html => {
      const el = document.getElementById(elementId);
      if (el) {
        el.innerHTML = html;
        // Corregir rutas root-relative contenidas en el componente
        fixRootRelativePaths(el);
        if (elementId === 'contacto') {
          el.classList.add('visible');
        }
      }
      return { success: true, elementId };
    })
    .catch(err => {
      console.warn(`✗ Error cargando ${elementId} desde ${primaryPath}:`, err.message);
      if (fallbackPath) {
        return fetch(fallbackPath)
          .then(response => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.text();
          })
          .then(html => {
            const el = document.getElementById(elementId);
            if (el) {
              el.innerHTML = html;
              fixRootRelativePaths(el);
            }
            return { success: true, elementId };
          })
          .catch(err2 => {
            console.error(`✗ Fallback también falló para ${elementId}:`, err2.message);
            return { success: false, elementId };
          });
      }
    });
}

// Función para corregir rutas root-relative en componentes inyectados
function fixRootRelativePaths(container) {
  // Detectar profundidad basada en el pathname actual
  const pathDepth = (window.location.pathname.match(/\//g) || []).length - 1;
  const prefixPath = '../'.repeat(pathDepth);
  
  // Corregir src de imágenes
  container.querySelectorAll('img[src^="/"]').forEach(img => {
    const newSrc = img.src.replace(/^\//, prefixPath);
    img.src = newSrc;
  });
  
  // Corregir href de links si es necesario
  container.querySelectorAll('a[href^="/"]').forEach(link => {
    const newHref = link.href.replace(/^\//, prefixPath);
    link.href = newHref;
  });
}

// Detectar el directorio raíz automáticamente
const scriptPath = document.currentScript?.src || '';
const baseUrl = scriptPath ? scriptPath.substring(0, scriptPath.lastIndexOf('/')) + '/../' : './';

// CRITICAL PATH: Cargar header y whatsapp inmediatamente
Promise.all([
  loadComponent("header", baseUrl + "components/header.html", "./components/header.html"),
  loadComponent("whatsapp-container", baseUrl + "components/whatsapp-logo.html", "./components/whatsapp-logo.html")
]).then(results => {
  results.forEach(result => {
    if (result.success) {
      console.log(`✓ ${result.elementId} cargado exitosamente`);
    }
  });
});

// NON-CRITICAL: Cargar footer y contacto cuando el navegador esté libre (requestIdleCallback)
if ('requestIdleCallback' in window) {
  requestIdleCallback(() => {
    loadComponent("footer", baseUrl + "components/footer.html", "./components/footer.html");
    loadComponent("contacto", baseUrl + "components/contacto.html", "./components/contacto.html");
  }, { timeout: 2000 });
} else {
  // Fallback para navegadores que no soportan requestIdleCallback
  setTimeout(() => {
    loadComponent("footer", baseUrl + "components/footer.html", "./components/footer.html");
    loadComponent("contacto", baseUrl + "components/contacto.html", "./components/contacto.html");
  }, 1500);
}

// ============================================
// INICIALIZAR BOTONES DE RETROCESO DINÁMICOS
// ============================================
function initializeBackButtons() {
    const backButtons = document.querySelectorAll('[data-back-to]');
    
    backButtons.forEach(btn => {
        const target = btn.getAttribute('data-back-to');
        
        // Detectar la profundidad de directorios actual
        const currentPath = window.location.pathname;
        
        // Contar cuántos niveles de profundidad hay desde la raíz
        let basePath = '';
        
        // Si estamos en cluster-topics (3+ niveles), necesitamos ../../
        if (currentPath.includes('/cluster-topics/')) {
            basePath = '../../';
        } 
        // Si estamos en catalogo, piFLOW, etc (2 niveles), necesitamos ../
        else {
            basePath = '../';
        }
        
        btn.href = basePath + target;
    });
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeBackButtons);
} else {
    initializeBackButtons();
}

if("loading"===document.readyState){document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll("img:not([loading])").forEach(e=>{e.setAttribute("loading","lazy")})})}else{document.querySelectorAll("img:not([loading])").forEach(e=>{e.setAttribute("loading","lazy")})}

// Optimized hamburger menu handler - batch DOM operations with requestIdleCallback
let hamburgerMenuInitialized = false;
function initHamburgerMenu() {
    if (hamburgerMenuInitialized) return;
    
    const menuBtn = document.querySelector(".menu-hamburguesa");
    const navMenu = document.querySelector("nav ul");
    
    if (!menuBtn || !navMenu) return;
    
    hamburgerMenuInitialized = true;
    
    menuBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        requestAnimationFrame(() => {
            const isOpen = navMenu.classList.toggle("menu-abierto");
            menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    });
    
    document.addEventListener("click", function(e) {
        if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
            requestAnimationFrame(() => {
                navMenu.classList.remove("menu-abierto");
                menuBtn.setAttribute("aria-expanded", "false");
            });
        }
    });
}

const headerElement = document.getElementById("header");
if (headerElement) {
    // Si header ya tiene contenido, inicializar menú
    if (headerElement.hasChildNodes() && headerElement.querySelector(".menu-hamburguesa")) {
        if ('requestIdleCallback' in window) {
            requestIdleCallback(() => initHamburgerMenu());
        } else {
            initHamburgerMenu();
        }
    } else {
        // Esperar a que se cargue el header
        const observer = new MutationObserver(() => {
            if (headerElement.querySelector(".menu-hamburguesa")) {
                if ('requestIdleCallback' in window) {
                    requestIdleCallback(() => initHamburgerMenu());
                } else {
                    initHamburgerMenu();
                }
                observer.disconnect();
            }
        });
        observer.observe(headerElement, {childList: true, subtree: true});
    }
};
