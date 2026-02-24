// Control de paneles de aplicaciones por industria
// Espera al DOM y alterna la clase `is-active` segun el select

document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('apps-select') || document.getElementById('industry-select');
  if (!select) return;

  const panels = Array.from(document.querySelectorAll('.apps-panel'));
  if (!panels.length) return;

  const showPanel = (industry) => {
    panels.forEach((panel) => {
      const isMatch = panel.dataset.industry === industry;
      panel.classList.toggle('is-active', isMatch);
    });
  };

  // Estado inicial segun el valor actual del select
  showPanel(select.value);

  // Cambios del usuario
  select.addEventListener('change', () => showPanel(select.value));
});
