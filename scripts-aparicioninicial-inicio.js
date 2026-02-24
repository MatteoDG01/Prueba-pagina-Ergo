// scripts-aparicioninicial-inicio.js
// Animaciones de aparición inicial para portada (index.html)
document.addEventListener("DOMContentLoaded",function(){const e=document.querySelector(".carrusel-wrapper");e&&setTimeout(()=>{e.classList.add("visible")},600);const t=document.querySelectorAll("#inicio .texto-titular span");t.forEach(e=>{e.style.animation="none",void e.offsetWidth,e.style.animation=""})});
