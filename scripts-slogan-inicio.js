// scripts-slogan-inicio.js
document.addEventListener("DOMContentLoaded",function(){const e=document.querySelector(".eslogan-container");if(e){const n=new IntersectionObserver(n=>{n.forEach(n=>{n.isIntersecting&&e.classList.add("visible")})},{threshold:.1});n.observe(e);}});
