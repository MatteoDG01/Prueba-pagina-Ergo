document.addEventListener('DOMContentLoaded',()=>{
  const contactoSection=document.getElementById('contacto');
  if(contactoSection){
    function checkVisibility(){
      const rect=contactoSection.getBoundingClientRect();
      const windowHeight=(window.innerHeight||document.documentElement.clientHeight);
      if(rect.top<=windowHeight&&rect.bottom>=0){
        contactoSection.classList.add('visible');
      }
    }
    window.addEventListener('scroll',checkVisibility);
    checkVisibility();
  }

  const form=document.getElementById('contact-form');
  const mensajeEnviado=document.getElementById('mensaje-enviado');
  if(form){
    form.addEventListener('submit',async(e)=>{
      e.preventDefault();
      const data=new FormData(form);
      const response=await fetch(form.action,{method:form.method,body:data,headers:{'Accept':'application/json'}});
      if(response.ok){
        form.reset();
        mensajeEnviado.classList.remove('hidden');
        mensajeEnviado.classList.add('visible');
        setTimeout(()=>{
          mensajeEnviado.classList.remove('visible');
          mensajeEnviado.classList.add('hidden');
        },3000);
      }else{
        alert('Hubo un problema al enviar el mensaje. Intenta nuevamente.');
      }
    });
  }
});