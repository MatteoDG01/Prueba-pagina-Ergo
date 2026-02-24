document.addEventListener('DOMContentLoaded', function() {
  const manubrioBanner = document.getElementById('manubrioBanner');
  const manubrioToggle = document.getElementById('manubrioToggle');
  const manubrioDetails = document.getElementById('manubrioDetails');

  if (manubrioBanner && manubrioToggle && manubrioDetails) {
    manubrioBanner.addEventListener('click', function() {
      const isVisible = manubrioDetails.style.display !== 'none';

      if (isVisible) {
        manubrioDetails.style.display = 'none';
        manubrioToggle.textContent = '+ Descubre cómo';
      } else {
        manubrioDetails.style.display = 'block';
        manubrioToggle.textContent = '- Cerrar';
      }
    });
  }
});
