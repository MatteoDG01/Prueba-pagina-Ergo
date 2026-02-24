document.addEventListener('DOMContentLoaded', function() {
  const expandBtns = document.querySelectorAll('.btn-expand-producto');

  expandBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const detalles = this.nextElementSibling;
      const isVisible = detalles.style.display !== 'none';

      if (isVisible) {
        detalles.style.display = 'none';
        this.textContent = '+ Ver detalles';
      } else {
        detalles.style.display = 'block';
        this.textContent = '- Ocultar detalles';
      }
    });
  });
});
