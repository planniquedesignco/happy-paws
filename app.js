(() => {
  'use strict';
  const config=window.SHOP_CONFIG || {};
  const services=Array.isArray(config.services)?config.services:[];
  const $=(s,root=document)=>root.querySelector(s);
  const $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const reduce=motion.matches;
  const brand=config.name || 'Happy Paws Pet Shop';
  const phone=String(config.whatsapp || '').replace(/\D/g,'');
  const svg=(id,cls)=>{const ns='http://www.w3.org/2000/svg';const s=document.createElementNS(ns,'svg');s.setAttribute('aria-hidden','true');if(cls)s.setAttribute('class',cls);const u=document.createElementNS(ns,'use');u.setAttribute('href','#'+id);s.append(u);return s};
  const element=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
  const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
  $$('[data-brand]').forEach(e=>e.textContent=brand);
  document.title=brand+' | Pet Grooming, Hotel & Essentials';
  $('#year').textContent=new Date().getFullYear();
  const address = config.address || 'Cheras, Kuala Lumpur, Malaysia';
  $('#shop-address').textContent=address;
  $('#footer-address').textContent=address;
  if(phone.length>=8){$('#shop-phone').textContent='+'+phone;$('#phone-detail').hidden=false;}
  if(config.openingHours){$('#opening-hours').textContent=config.openingHours;$('#hours-detail').hidden=false;}
  const mapQuery=config.mapsQuery || address;
  const mapURL='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapQuery);
  $('#map').src='https://maps.google.com/maps?q='+encodeURIComponent(mapQuery)+'&t=&z='+clamp(Number(config.mapZoom)||14,1,20)+'&ie=UTF8&iwloc=&output=embed';
  $('#map').title='Google Maps — '+address;
  $('#map-link').href=mapURL;
  $('#footer-map').href=mapURL;
  if(phone.length<8){
    const submit=$('#enquiry button[type=submit]');
    submit.replaceChildren(svg('wa'),document.createTextNode(' Prepare enquiry'));
  }

  // Render the service menu from a single client-editable file.
  const serviceGrid=$('#service-grid'),select=$('#service-select');
  services.forEach((service,i)=>{
    const card=element('button','service-card reveal');card.type='button';card.dataset.service=service.id;card.dataset.motion='card';card.style.setProperty('--delay',((i%3)*80)+'ms');card.setAttribute('aria-label','View '+service.title+' details, from RM'+service.price+' '+service.unit);card.setAttribute('aria-haspopup','dialog');
    const photo=element('span','service-photo');const image=element('img');image.src=service.image;image.alt=service.title;image.loading='lazy';image.width=512;image.height=512;photo.append(image);
    const content=element('span','service-content');
    const title=element('span','service-name',service.title);
    const bottom=element('span','service-bottom');const price=element('span','service-price');const priceMain=element('span','price-main');priceMain.append(element('span','from','From'),element('strong',null,'RM'+service.price));price.append(priceMain,element('span','unit',service.unit));
    const more=element('span','service-more');more.append(element('span','details-label','Details'),element('span','service-arrow'));more.lastChild.append(svg('arrow'));bottom.append(price,more);
    content.append(title,element('span','service-highlight',service.highlight),bottom);card.append(photo,content);serviceGrid.append(card);
    const option=element('option',null,service.title);option.value=service.title;select.append(option);
    card.addEventListener('click',()=>openService(service));
  });
  for(const label of ['Pet shop products','Other enquiry']){const o=element('option',null,label);o.value=label;select.append(o)}

  const serviceDialog=$('#service-dialog'),form=$('#enquiry');
  let selectedService=null;
  function openService(service){
    selectedService=service;
    $('#service-image').src=service.image;$('#service-image').alt=service.title;
    $('#service-kicker').textContent=service.category;$('#service-title').textContent=service.title;$('#service-rate').textContent='From RM'+service.price+' '+service.unit;
    $('#service-desc').textContent=service.description;
    const list=$('#service-highlights');list.replaceChildren();
    service.includes.forEach(text=>{const item=element('li');item.append(svg('check'),element('span',null,text));list.append(item)});
    $('#service-note').textContent=service.note;
    serviceDialog.showModal();
    serviceDialog.scrollTop=0;
  }
  function goToForm(service){
    if(service && [...select.options].some(o=>o.value===service))select.value=service;
    form.scrollIntoView({behavior:reduce?'instant':'smooth',block:'start'});
    setTimeout(()=>form.querySelector('input').focus({preventScroll:true}),reduce?0:550);
  }
  $$('[data-footer-service]').forEach(b=>{
    const service=services.find(s=>s.id===b.dataset.footerService);
    b.setAttribute('aria-haspopup','dialog');
    if(service)b.addEventListener('click',()=>openService(service));
    else b.hidden=true;
  });
  $('#enquire-service').addEventListener('click',()=>{const name=selectedService?.title;serviceDialog.close();goToForm(name)});
  $$('[data-book]').forEach(b=>b.addEventListener('click',()=>goToForm(b.dataset.book)));

  // A WhatsApp draft is a preview until the client adds a confirmed number.
  const msgDialog=$('#message-dialog'),preview=$('#message-preview'),copyStatus=$('#copy-status');
  function whatsapp(message){
    if(phone.length>=8){window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');return}
    preview.value=message;copyStatus.textContent='';msgDialog.showModal();
  }
  $$('[data-wa]').forEach(b=>b.addEventListener('click',()=>whatsapp('Hi '+brand+'! I would like to enquire about pet care services.')));
  form.addEventListener('submit',event=>{
    event.preventDefault();if(!form.reportValidity())return;
    const d=new FormData(form);
    whatsapp('Hi '+brand+'! I would like to make an enquiry.\n\nName: '+d.get('name')+'\nContact: '+d.get('phone')+'\nPet type: '+d.get('pet')+'\nService: '+d.get('service')+(d.get('date')?'\nPreferred date: '+d.get('date'):'')+'\nDetails: '+d.get('message'));
  });
  $('#copy-message').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(preview.value);copyStatus.textContent='Enquiry copied.'}catch{preview.focus();preview.select();copyStatus.textContent='Select and copy the text above.'}});
  $$('dialog .dialog-close').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
  $$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));

  // Mobile sticky menu.
  const nav=$('#nav'),menu=$('.menu-toggle');
  function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')}
  menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
  $$('#nav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('click',e=>{if(!e.target.closest('.header'))setMenu(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
  window.addEventListener('resize',()=>{if(innerWidth>820)setMenu(false)});

  // Scroll-linked text reveal, image parallax and staggered card entrances.
  let words=[];
  if(!reduce && 'IntersectionObserver' in window){
    $$('.word-reveal').forEach(h=>{
      const text=h.textContent.trim();h.setAttribute('aria-label',text);h.replaceChildren();
      const inner=[];
      text.split(/\s+/).forEach((word,i)=>{if(i)h.append(document.createTextNode(' '));const outer=element('span','word'),span=element('span','word-inner',word);outer.setAttribute('aria-hidden','true');outer.append(span);h.append(outer);inner.push(span)});
      words.push({heading:h,inner});
    });
    document.documentElement.classList.add('motion-ready');
    const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}},{threshold:.12,rootMargin:'0px 0px -15px 0px'});
    $$('.reveal').forEach(e=>observer.observe(e));
  }
  const sections=$$('#main section[id]'),navLinks=$$('#nav a'),parallax=$$('.parallax'),video=$('#hero-video');
  const progress=$('.scroll-progress span');let scheduled=false;
  function update(){
    const height=innerHeight,scroll=scrollY,total=document.documentElement.scrollHeight-height;
    let current='home';sections.forEach(s=>{if(s.getBoundingClientRect().top <= height*.25+70)current=s.id});
    if(!navLinks.some(a=>a.hash==='#'+current)&&current==='reviews')current='gallery';
    if(scroll+height>=document.documentElement.scrollHeight-8)current='contact';
    navLinks.forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
    progress.style.transform='scaleX('+clamp(total?scroll/total:0,0,1)+')';
    if(!reduce){
      video.style.setProperty('--hero-offset',clamp(scroll*.08,0,38)+'px');
      words.forEach(({heading,inner})=>{
        const r=heading.getBoundingClientRect();const amount=clamp((height*.96-r.top)/(height*.42),0,1);
        const length=inner.length;
        inner.forEach((w,i)=>{const local=clamp(amount*(length*.48+1)-i*.48,0,1);w.style.setProperty('--wy',(100*(1-local)).toFixed(1)+'%');w.style.setProperty('--wo',local.toFixed(2))});
      });
      parallax.forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<height){const max=Math.min(r.height*.038,22);const shift=clamp((height/2-r.top-r.height/2)*.045,-max,max);e.style.setProperty('--parallax',shift+'px')}});
    }
    scheduled=false;
  }
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);schedule();

  // Keep background video silent, inline and data-friendly. A poster remains if autoplay fails.
  video.muted=true;video.defaultMuted=true;
  let videoVisible=true;
  if(reduce){video.autoplay=false;video.removeAttribute('autoplay');video.pause()}
  else if('IntersectionObserver' in window){
    const videoObserver=new IntersectionObserver(entries=>{videoVisible=entries[0].isIntersecting;if(videoVisible&&!document.hidden)video.play().catch(()=>{});else video.pause()},{threshold:.06});videoObserver.observe($('#home'));
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden||reduce||!videoVisible)video.pause();else video.play().catch(()=>{})});

  // Auto gallery: native swipe / scrolling, dot & arrow controls, and a lightbox.
  const track=$('#gallery-track'),slides=$$('.gallery-slide'),dots=$('#gallery-dots');
  let pages=[],activePage=0, inGallery=false,hover=false,manualAt=0,focusWithin=false;
  function calculate(){
    const max=Math.max(0,track.scrollWidth-track.clientWidth);
    const base=slides[0].offsetLeft;
    const offsets=slides.map(s=>clamp(s.offsetLeft-base,0,max));
    pages=offsets.filter((n,i)=>i===0||Math.abs(n-offsets[i-1])>8);
    if(!pages.length)pages=[0];
    dots.replaceChildren();
    pages.forEach((p,i)=>{const b=element('button');b.type='button';b.setAttribute('aria-label','Gallery position '+(i+1));b.addEventListener('click',()=>go(i,true));dots.append(b)});
    sync();
  }
  function sync(){
    if(!pages.length)return;
    activePage=0;pages.forEach((p,i)=>{if(Math.abs(track.scrollLeft-p)<Math.abs(track.scrollLeft-pages[activePage]))activePage=i});
    [...dots.children].forEach((dot,i)=>dot.setAttribute('aria-current',String(i===activePage)));
  }
  function go(index,manual=false){
    const count=pages.length;if(count<2)return;
    if(manual)manualAt=Date.now();
    const i=(index+count)%count;
    track.scrollTo({left:pages[i],behavior:reduce?'instant':'smooth'});
  }
  $('.carousel-controls .prev').addEventListener('click',()=>go(activePage-1,true));
  $('.carousel-controls .next').addEventListener('click',()=>go(activePage+1,true));
  track.addEventListener('scroll',sync,{passive:true});
  track.addEventListener('pointerdown',()=>manualAt=Date.now(),{passive:true});
  track.addEventListener('touchstart',()=>manualAt=Date.now(),{passive:true});
  const gallerySection=$('#gallery');
  gallerySection.addEventListener('mouseenter',()=>hover=true);gallerySection.addEventListener('mouseleave',()=>hover=false);
  gallerySection.addEventListener('focusin',()=>focusWithin=true);gallerySection.addEventListener('focusout',e=>{if(!gallerySection.contains(e.relatedTarget))focusWithin=false});
  if('IntersectionObserver' in window){new IntersectionObserver(e=>{inGallery=e[0].isIntersecting},{threshold:.22}).observe(track)}else{inGallery=true}
  window.addEventListener('resize',calculate);calculate();
  if(!reduce)setInterval(()=>{if(inGallery&&!hover&&!focusWithin&&!document.hidden&&!$('dialog[open]')&&Date.now()-manualAt>5000){go(activePage+1)}},4200);
  const lightbox=$('#gallery-dialog');let photoIndex=0;
  function showPhoto(i){photoIndex=(i+slides.length)%slides.length;const img=$('img',slides[photoIndex]);$('#lightbox-image').src=img.src;$('#lightbox-image').alt=img.alt;$('#lightbox-caption').textContent=img.alt}
  slides.forEach((b,i)=>b.addEventListener('click',()=>{manualAt=Date.now();showPhoto(i);lightbox.showModal()}));
  $('.lightbox-prev').addEventListener('click',()=>showPhoto(photoIndex-1));$('.lightbox-next').addEventListener('click',()=>showPhoto(photoIndex+1));
  lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(photoIndex-1)}if(e.key==='ArrowRight'){e.preventDefault();showPhoto(photoIndex+1)}});
})();
