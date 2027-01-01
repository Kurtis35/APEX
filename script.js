(() => {
  const page=location.pathname.split('/').pop()||'index.html';
  document.body.dataset.division=page==='apparel.html'?'apparel':page==='business-clothing.html'?'business':page==='growth-systems.html'?'systems':'house';
  const menuButton=document.querySelector('.menu-button');
  const nav=document.querySelector('.main-nav');
  const header=document.querySelector('.site-header');
  const progress=document.querySelector('.progress');
  const closeMenu=()=>{nav?.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');menuButton?.setAttribute('aria-label','Open navigation');document.body.classList.remove('menu-open')};
  menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';nav?.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');document.body.classList.toggle('menu-open',open)});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  const updateScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+'%';header?.classList.toggle('scrolled',scrollY>12)};
  addEventListener('scroll',updateScroll,{passive:true});updateScroll();
  document.querySelectorAll('[data-interest]').forEach(link=>link.addEventListener('click',()=>{const select=document.querySelector('[name="interest"]');if(select)select.value=link.dataset.interest}));
  const params=new URLSearchParams(location.search);const interest=document.querySelector('[name="interest"]');if(params.has('interest')&&interest&&[...interest.options].some(o=>o.value===params.get('interest')||o.textContent===params.get('interest')))interest.value=params.get('interest');
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  const hero=document.querySelector('.hero');if(hero&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const emblem=document.createElement('div');emblem.className='hero-emblem';emblem.setAttribute('aria-hidden','true');emblem.innerHTML='<div class="hero-emblem-ring"></div><div class="hero-emblem-core"></div>';hero.append(emblem);hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=hero.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;emblem.style.marginLeft=(x*16)+'px';emblem.style.marginTop=(y*12)+'px'})}
  if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.section,.home-intro,.division-tile,.manifesto-band,.quote-panel,.cta-panel,.image-panel,.feature-row,.info-card,.step').forEach(el=>{el.classList.add('reveal');io.observe(el)})}
  const form=document.querySelector('.enquiry-form');
  const category=form?.querySelector('[name="interest"]');
  const quote=form?.querySelector('.quote-fields');
  const updateQuote=()=>{if(!quote)return;const show=category?.value==='Business Clothing';quote.classList.toggle('is-open',show);quote.querySelectorAll('[data-quote-required]').forEach(el=>el.required=show)};
  category?.addEventListener('change',updateQuote);updateQuote();
  form?.addEventListener('submit',async e=>{
    e.preventDefault();const feedback=form.querySelector('.form-feedback');const submit=form.querySelector('[type="submit"]');const data=new FormData(form);
    const name=String(data.get('name')||'').trim();const email=String(data.get('email')||'').trim();const message=String(data.get('message')||'').trim();
    if(!name||!/^\\S+@\\S+\\.\\S+$/.test(email)||!message){feedback.textContent='Please provide your name, a valid email address and a short project brief.';feedback.className='form-feedback error';return}
    const endpoint=window.APEX_CONFIG?.enquiryEndpoint?.trim();
    if(!endpoint){feedback.textContent='Your brief is ready, but secure online submission has not been connected yet. No information has been sent or stored. Please use the confirmed APEX contact channel.';feedback.className='form-feedback error';return}
    submit.disabled=true;submit.textContent='Sending…';
    try{const payload=Object.fromEntries(data.entries());const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});if(!response.ok)throw new Error('Submission failed');feedback.textContent='Thank you. Your enquiry has been submitted.';feedback.className='form-feedback success';form.reset();updateQuote()}
    catch(err){feedback.textContent='We could not submit your enquiry. Please try again or contact APEX through its confirmed business channel.';feedback.className='form-feedback error'}
    finally{submit.disabled=false;submit.innerHTML='Send enquiry <span>↗</span>'}
  });
})();