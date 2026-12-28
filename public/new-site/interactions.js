(() => {
  'use strict';
  const t=value=>window.FMANAR_I18N?.t(value)||value;
  const track=(name,tags={})=>{for(const [key,value]of Object.entries(tags))window.clarity?.('set',key,value);window.clarity?.('event',name)};
  const slides=[...document.querySelectorAll('.hero>picture')];let current=0;
  function show(n){if(!slides.length)return;current=(n+slides.length)%slides.length;slides.forEach((slide,index)=>slide.classList.toggle('active',index===current));document.getElementById('count').textContent='0'+(current+1)+' / 03'}
  document.getElementById('prev')?.addEventListener('click',()=>show(current-1));document.getElementById('next')?.addEventListener('click',()=>show(current+1));
  let touchStart=null;document.querySelector('.hero')?.addEventListener('touchstart',e=>{if(!e.target.closest('a,button,input,select'))touchStart={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}},{passive:true});document.querySelector('.hero')?.addEventListener('touchend',e=>{if(!touchStart)return;const delta=e.changedTouches[0].clientX-touchStart.x,vertical=e.changedTouches[0].clientY-touchStart.y;if(Math.abs(delta)>50&&Math.abs(delta)>Math.abs(vertical))show(current+(delta<0?1:-1));touchStart=null},{passive:true});
  const menu=document.querySelector('.menu'),nav=document.getElementById('nav');
  menu?.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
  const form=document.getElementById('project-form'),email=form.elements.email,phone=form.elements.phone,status=document.getElementById('status'),submit=form.querySelector('[type=submit]');
  function validate(){email.setCustomValidity(email.value.trim()||phone.value.trim()?'':t('Please enter your email address or WhatsApp / phone number.'))}
  [email,phone].forEach(input=>input.addEventListener('input',validate));document.addEventListener('fmanar:language',validate);validate();
  document.querySelectorAll('[data-role]').forEach(button=>button.addEventListener('click',()=>document.querySelectorAll('.role-options button').forEach(option=>option.classList.toggle('active',option.dataset.role===button.dataset.role))));
  let busy=false;
  form.addEventListener('submit',async event=>{
    event.preventDefault();validate();if(!form.reportValidity()||busy)return;
    busy=true;submit.disabled=true;form.setAttribute('aria-busy','true');status.hidden=false;status.dataset.state='sending';status.textContent=t('Sending your inquiry…');
    try{
      const response=await fetch('/api/public/request-info',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},signal:AbortSignal.timeout(20000),body:JSON.stringify({name:form.elements.name.value.trim(),email:email.value.trim(),telephone:phone.value.trim(),country:form.elements.country.value,topic:document.querySelector('.role-options button.active')?.dataset.role||'Furniture project',message:form.elements.message.value.trim(),accepted:form.querySelector('input[type=checkbox]').checked,company:form.elements.company.value})});
      const result=await response.json();if(!response.ok||result.ok!==true)throw Error('Delivery not confirmed');
      status.dataset.state='sent';status.textContent=t('Thank you. Your inquiry has been sent. Our team will contact you using the details you provided.');track('inquiry_submit_success');form.reset();document.querySelectorAll('.role-options button').forEach(button=>button.classList.remove('active'));validate();
    }catch{
      status.dataset.state='error';status.textContent=t('We could not confirm your submission. Your details have been kept. Please try again, or email fmnhome2015@gmail.com.');track('inquiry_submit_error');
    }finally{busy=false;submit.disabled=false;form.removeAttribute('aria-busy')}
  });
  const qr=document.getElementById('whatsapp-dialog');document.getElementById('whatsapp-open')?.addEventListener('click',()=>{qr.showModal();track('whatsapp_qr_open')});document.getElementById('whatsapp-close')?.addEventListener('click',()=>qr.close());
  document.addEventListener('click',event=>{const link=event.target.closest('a');if(!link)return;if(link.href.startsWith('mailto:'))track('email_click');else if(link.href.includes('facebook.com'))track('facebook_click');else if(link.href.includes('tiktok.com'))track('tiktok_click')});
})();
