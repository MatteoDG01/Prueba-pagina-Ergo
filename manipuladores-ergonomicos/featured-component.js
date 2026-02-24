/**
 * Sistema de componentes reutilizables para secciones destacadas
 * Carga dinámicamente secciones desde featured-sections.json
 */

class FeaturedSectionComponent {
  constructor(containerId, dataUrl) {
    this.containerId = containerId;
    this.dataUrl = dataUrl;
    this.sections = [];
  }

  async init() {
    try {
      const response = await fetch(this.dataUrl);
      this.sections = await response.json();
      this.render();
      this.attachEventListeners();
    } catch (error) {
      console.error('Error loading featured sections:', error);
    }
  }

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    container.innerHTML = this.sections
      .map((section, index) => this.createSectionHTML(section, index))
      .join('');
  }

  createSectionHTML(section, index) {
    return `
      <section class="featured-section" data-section-id="${section.id}">
        <div class="featured-container">
          <div class="featured-banner" id="banner-${section.id}">
            <div class="featured-content-banner">
              <img src="${section.image}" alt="${section.title}" class="featured-icon" />
              <div class="featured-text">
                <h3>${section.title}</h3>
                <p>${section.description}</p>
              </div>
              <button class="featured-toggle" id="toggle-${section.id}" data-section-id="${section.id}">+ Descubre cómo</button>
            </div>
          </div>
          <div class="featured-details" id="details-${section.id}" style="display:none;">
            <div class="featured-details-content">
              <div class="featured-details-image">
                ${Array.isArray(section.detailsImages) && (section.id === 'manipulacion-af' || section.id === 'manubrio-flexible') ? `<img src="${section.detailsImages[1]}" alt="${section.detailsTitle}" style="max-width:320px;margin:8px auto;display:block;" />` : `<img src="${section.image}" alt="${section.detailsTitle}" />`}
              </div>
              <div class="featured-details-text">
                <h3>${section.detailsTitle}</h3>
                <p>${section.detailsDescription}</p>
                <div class="featured-info-box">
                  <h4>¿Por qué es importante?</h4>
                  <ul>
                    ${section.benefits.map(benefit => `
                      <li><strong>${benefit.title}:</strong> ${benefit.text}</li>
                    `).join('')}
                  </ul>
                </div>
                <a href="#contacto" class="cta-featured">Solicita Información</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  attachEventListeners() {
    this.sections.forEach(section => {
      const toggle = document.getElementById(`toggle-${section.id}`);
      const details = document.getElementById(`details-${section.id}`);

      if (toggle && details) {
        toggle.addEventListener('click', (e) => {
          e.stopPropagation();
          const isVisible = details.style.display !== 'none';
          details.style.display = isVisible ? 'none' : 'block';
          toggle.textContent = isVisible ? '+ Descubre cómo' : '- Cerrar';
        });
      }
    });
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  const featuredComponent = new FeaturedSectionComponent(
    'featured-sections-container',
    './featured-sections.json'
  );
  featuredComponent.init();
});
