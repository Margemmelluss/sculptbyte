const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function closeMenu() { menu.setAttribute('aria-expanded','false'); nav.classList.remove('open'); }
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
});
nav.addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); }
});
for (const button of document.querySelectorAll('[data-category]')) {
  button.addEventListener('click',()=>{
    document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    let count=0;
    for(const project of document.querySelectorAll('[data-project]')){
      project.hidden=button.dataset.category!=='All projects' && button.dataset.category!==project.dataset.project;
      if(!project.hidden) count++;
    }
    document.querySelector('#empty-projects').hidden=count!==0;
  });
}
const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting){
    target.classList.add('entered'); observer.unobserve(target);
  }
},{threshold:.08}) : null;
document.querySelectorAll('.service,.process li,.plan,.story-copy').forEach(e=>observer?.observe(e));
const floating=document.querySelector('.floating');
if(floating){
  const update=()=>{floating.classList.toggle('visible',window.scrollY>420);};
  window.addEventListener('scroll',update,{passive:true});update();
}

const form=document.querySelector('#enquiry');
if(form){
  const plan = new URLSearchParams(location.search).get('plan');
  if([...form.elements.plan.options].some(o=>o.value===plan))form.elements.plan.value=plan;
  const serviceId=import.meta.env.VITE_FORMSPREE_ID?.trim();
  const send=document.querySelector('#send');
  send.disabled=false;
  if(serviceId)send.firstChild.textContent='Send enquiry ';
  const status=document.querySelector('#form-status');
  const draft=document.querySelector('#draft-link');
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    const data=Object.fromEntries(new FormData(form));
    for(const field of ['name','requirements']){
      if(!data[field].trim()){
        const input=form.elements[field];
        input.setCustomValidity('Please enter '+(field==='name'?'your full name.':'your website requirements.'));
        input.reportValidity();
        input.addEventListener('input',()=>input.setCustomValidity(''),{once:true});
        return;
      }
    }
    const fields={Name:data.name,Email:data.email,Phone:data.phone,Package:form.elements.plan.selectedOptions[0].textContent,Domain:data.domain,Requirements:data.requirements,'Additional details':data.details};
    const subject='SculptByte website enquiry';
    const body=Object.entries(fields).filter(([,v])=>v).map(([k,v])=>k+': '+v).join('\n\n');
    draft.href='mailto:'+form.dataset.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    if(!serviceId){draft.hidden=false;status.textContent='Your enquiry is ready. Open the draft below, then send it from your mail app.';return;}
    send.disabled=true;status.textContent='Sending your enquiry…';draft.hidden=true;
    try{
      const result=await fetch('https://formspree.io/f/'+encodeURIComponent(serviceId),{
        method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},
        body:JSON.stringify({...data,plan:fields.Package,_subject:subject})
      });
      if(!result.ok)throw Error('Delivery failed');
      form.reset();status.textContent='Your enquiry has been sent. We’ll reply to your email.';
    }catch{status.textContent='Delivery failed. Try again or send your enquiry using the email draft below.';draft.hidden=false;}
    finally{send.disabled=false;}
  });
}
