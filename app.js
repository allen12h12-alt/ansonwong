/* UNICO portfolio: no external libraries, trackers or network dependencies. */
(() => {
  'use strict';
  const data = window.PORTFOLIO;
  const $ = s => document.querySelector(s);
  const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labels = {residential:['私宅设计','PRIVATE RESIDENCE'],commercial:['商业空间','COMMERCIAL SPACE'],renovation:['旧改规划','RENOVATION']};
  let english = false, filter = 'all', expanded = false, activeProject = null, currentImage = 0, activeModal = null, returnFocus = null, savedY = 0;
  $('#hero-image').src = data.hero;
  $('#portrait').src = data.portrait;
  function card(p) {
    const c = labels[p.category];
    return `<article class="project"><button class="project-media" data-project="${p.id}" aria-label="${escape(english ? 'View '+p.titleEn : '查看'+p.titleZh)}"><img src="${p.cover}" alt="${escape(p.titleZh+' / '+p.titleEn)}" loading="lazy" decoding="async" width="1000" height="750"><span class="image-open" aria-hidden="true">+</span></button><div class="project-meta"><span>${c[1]}</span><span>${p.images.length} ${english?'IMAGES':'张图片'}</span></div><button class="project-title-button" data-project="${p.id}"><h3 class="zh">${escape(p.titleZh)}</h3><div class="title-en">${escape(p.titleEn)}</div></button><p class="zh">${escape(p.descriptionZh)}</p><p class="english">${escape(p.descriptionEn)}</p></article>`;
  }
  function renderWorks() {
    const list=data.projects.filter(p=>filter==='all'||p.category===filter);
    $('#project-grid').innerHTML=(expanded?list:list.slice(0,6)).map(card).join('');
    $('#load-more').hidden=expanded||list.length<=6;
    $('#load-more').textContent=english?`Explore all ${list.length} works`:`展开全部 ${list.length} 组作品`;
    $('#filter-status').textContent=english?`${list.length} works in this selection`:`此分类共 ${list.length} 组作品`;
  }
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    filter=button.dataset.filter; expanded=false;
    document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    renderWorks();
  }));
  $('#load-more').addEventListener('click',()=>{expanded=true;renderWorks();const target=$('#project-grid').children[6];if(target){target.querySelector('button').focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'smooth'});}});
  $('#project-grid').addEventListener('click',e=>{const b=e.target.closest('[data-project]');if(b)openProject(b.dataset.project);});
  $('#language').addEventListener('click',()=>{
    english=!english;document.body.classList.toggle('english-mode',english);document.documentElement.lang=english?'en':'zh-CN';
    $('#language').setAttribute('aria-pressed',String(english));$('#language').setAttribute('aria-label',english?'切换双语展示':'Switch to English');$('#language').textContent=english?'EN / 中':'中 / EN';
    renderWorks();if(activeProject)renderDetailText();
  });
  function openModal(modal) {
    returnFocus=document.activeElement;activeModal=modal;savedY=window.scrollY;
    modal.hidden=false;document.body.style.top=`-${savedY}px`;document.body.style.position='fixed';document.body.style.width='100%';
    modal.querySelector('[data-close]').focus({preventScroll:true});
    document.querySelectorAll('main,.header,.mobile-dock,.skip').forEach(el=>{el.setAttribute('inert','');el.setAttribute('aria-hidden','true');});
  }
  function closeModal() {
    if(!activeModal)return;activeModal.hidden=true;activeModal=null;
    document.body.style.position='';document.body.style.top='';document.body.style.width='';document.querySelectorAll('main,.header,.mobile-dock,.skip').forEach(el=>{el.removeAttribute('inert');el.removeAttribute('aria-hidden');});
    const old=document.documentElement.style.scrollBehavior;document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,savedY);document.documentElement.style.scrollBehavior=old;
    if(returnFocus&&document.contains(returnFocus))returnFocus.focus({preventScroll:true});
  }
  document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',closeModal));
  document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal();}));
  document.addEventListener('keydown',e=>{
    if(!activeModal)return;
    if(e.key==='Escape'){e.preventDefault();closeModal();}
    if(e.key==='Tab'){
      const focusable=[...activeModal.querySelectorAll('button:not([disabled]),a[href],[tabindex="0"]')].filter(x=>x.offsetParent!==null);
      const first=focusable[0],last=focusable[focusable.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
    if(activeModal.id==='project-modal'&&e.key==='ArrowRight'){e.preventDefault();showImage(currentImage+1);}
    if(activeModal.id==='project-modal'&&e.key==='ArrowLeft'){e.preventDefault();showImage(currentImage-1);}
  });
  function renderDetailText(){
    const p=activeProject,c=labels[p.category];
    $('#detail-category').textContent=english?c[1]:c[0]+' / '+c[1];
    $('#detail-source').textContent=english?`ORIGINAL PORTFOLIO · PAGE ${p.page}`:`原作品集 · 第 ${p.page} 页`;
    $('#detail-title').innerHTML=`<span class="zh">${escape(p.titleZh)}</span><span class="detail-en-title">${escape(p.titleEn)}</span>`;
    $('#detail-zh').textContent=p.descriptionZh;$('#detail-en').textContent=p.descriptionEn;
  }
  function openProject(id){
    activeProject=data.projects.find(p=>p.id===id);if(!activeProject)return;
    currentImage=0;renderDetailText();
    $('#thumbnails').innerHTML=activeProject.images.map((src,i)=>`<button data-image="${i}" aria-label="${english?'View image':'查看图片'} ${i+1}" aria-current="${i===0}"><img src="${src}" alt="" loading="lazy"></button>`).join('');
    showImage(0);openModal($('#project-modal'));$('#project-modal').scrollTop=0;
  }
  function showImage(i){
    if(!activeProject)return;currentImage=(i+activeProject.images.length)%activeProject.images.length;
    $('#detail-image').src=activeProject.images[currentImage];$('#detail-image').alt=activeProject.titleZh+' / '+activeProject.titleEn+' — '+(currentImage+1);
    $('#image-count').textContent=`${currentImage+1} / ${activeProject.images.length}`;
    $('#previous-image').disabled=$('#next-image').disabled=activeProject.images.length===1;
    document.querySelectorAll('[data-image]').forEach(b=>b.setAttribute('aria-current',String(Number(b.dataset.image)===currentImage)));
    const next=new Image();next.src=activeProject.images[(currentImage+1)%activeProject.images.length];
  }
  $('#previous-image').addEventListener('click',()=>showImage(currentImage-1));$('#next-image').addEventListener('click',()=>showImage(currentImage+1));
  $('#thumbnails').addEventListener('click',e=>{const b=e.target.closest('[data-image]');if(b)showImage(Number(b.dataset.image));});
  let startX=0,startY=0,touching=false;
  $('#detail-image').addEventListener('touchstart',e=>{touching=e.touches.length===1;if(touching){startX=e.touches[0].clientX;startY=e.touches[0].clientY;}},{passive:true});
  $('#detail-image').addEventListener('touchend',e=>{if(!touching)return;const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)showImage(currentImage+(dx<0?1:-1));touching=false;},{passive:true});
  function share(){ $('#share-status').textContent='';openModal($('#share-modal')); }
  $('#share-open').addEventListener('click',share);$('#share-mobile').addEventListener('click',share);
  $('#copy-link').addEventListener('click',async()=>{
    if(location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)){$('#share-status').textContent=english?'This is a local preview. Open the published website to share its link.':'当前为本地预览。请在正式上线的网址中打开，再复制链接分享。';return;}
    let copied=false;try{await navigator.clipboard.writeText(location.href.split('#')[0]);copied=true;}catch{
      const input=document.createElement('textarea');input.value=location.href.split('#')[0];input.style.cssText='position:fixed;left:-10000px;top:0';$('#share-modal').append(input);input.select();try{copied=document.execCommand('copy');}catch{}input.remove();
    }
    $('#share-status').textContent=copied?(english?'Link copied.':'链接已复制。'):(english?'Copy the address from your browser.':'请长按或从浏览器地址栏复制链接。');
  });
  $('#contact-open').addEventListener('click',()=>openModal($('#contact-modal')));
  renderWorks();
})();
