// Animación de aparición de productos en el home
document.addEventListener("DOMContentLoaded",function(){const e=document.querySelectorAll(".producto"),t=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&e.target.classList.add("visible")})},{threshold:.1});e.forEach(e=>{t.observe(e)})});
