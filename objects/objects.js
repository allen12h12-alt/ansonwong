(function(){
 'use strict';
 var $=function(s){return document.querySelector(s)}, list=function(s){return Array.from(document.querySelectorAll(s))};
 var cards=list('.card'), tabs=list('.tabs button'), filter=$('#form'), viewer=$('#view');
 var params=new URLSearchParams(location.search), english=params.get('lang')==='en', inView=[], selected=null, files=[], photo=0, source=null;
 var tags={'furniture':['家具','Furniture'],'vessels':['器皿','Vessels'],'all':['全部类型','All types'],
  lounge:['休闲椅','Lounge chairs'],coffee:['茶几','Coffee tables'],storage:['柜架','Storage'],sofa:['沙发','Sofas'],dining:['餐桌','Dining tables'],bench:['长凳','Benches'],diningchair:['餐椅','Dining chairs'],console:['玄关与边桌','Consoles & side tables'],
  pitchers:['公道杯','Pitchers'],gaiwans:['盖碗','Gaiwans'],cups:['茶杯','Tea cups'],teapots:['茶壶','Teapots'],trays:['茶盘','Tea trays'],stoves:['茶炉','Tea stoves'],incense:['香插','Incense holders'],objects:['陈设陶器','Sculptural vessels']};
 var t=function(a,b){return english?b:a},label=function(key){return tags[key][english?1:0]},num=function(n){return ('0'+n).slice(-2)};
 var section='all',type='all',savedOverflow='';
 function imageName(key){
  if(key.indexOf('f-')===0)return t('家具','Furniture');
  if(key.indexOf('group-')!==-1)return t('实拍合照','Group photograph');
  if(key.indexOf('-real.')!==-1)return t('实拍参考','Actual photograph');
  if(key.indexOf('-table.')!==-1)return t('茶席示意','Styled setting');
  if(key.indexOf('-use.')!==-1)return t('使用示意','In use · illustration');
  if(key.indexOf('-texture.')!==-1)return t('细节示意','Detail rendering');
  return t('器形示意','Form study');
 }
 function language(){
  document.documentElement.lang=english?'en':'zh-CN';
  list('.brand,.back,footer a:first-child').forEach(function(a){a.href=english?'./index.html?lang=en':'./index.html'});
  $('#lang').textContent=t('中 / EN','EN / 中');$('#lang').setAttribute('aria-label',t('Switch to English','切换中文'));
  $('.tabs').setAttribute('aria-label',t('作品分类','Collections'));filter.setAttribute('aria-label',t('按类型筛选','Filter by type'));
  $('#close').setAttribute('aria-label',t('关闭','Close'));$('#prev').setAttribute('aria-label',t('上一张','Previous image'));$('#next').setAttribute('aria-label',t('下一张','Next image'));
  list('.open img').forEach(function(img){var c=img.closest('.card');img.alt=c.querySelector(english?'.subname':'.primary').textContent;});
  cards.forEach(function(c){c.querySelector('.primary').hidden=english;c.querySelector('.subname').classList.toggle('english-title',english)});
 }
 function apply(){
  var exists=function(c){return section==='all'||c.dataset.set===section};
  var groups=[];
  cards.filter(exists).forEach(function(c){if(groups.indexOf(c.dataset.type)<0)groups.push(c.dataset.type)});
  if(groups.indexOf(type)<0)type='all';
  filter.textContent='';
  ['all'].concat(groups).forEach(function(k){filter.add(new Option(label(k),k,false,type===k));});
  inView=[];
  cards.forEach(function(c){c.hidden=!exists(c)||(type!=='all'&&c.dataset.type!==type);if(!c.hidden)inView.push(c)});
  tabs.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.set===section))});
  $('#total').textContent=inView.length;$('#piece-word').textContent=inView.length===1?'object':'objects';
 }
 function show(i){
  photo=(i+files.length)%files.length;
  var key=files[photo],kind=imageName(key),image=$('#image');
  image.src='objects/images/'+key;
  image.alt=$('#object-title').textContent+' · '+kind+' '+(photo+1);
  $('#number').textContent=num(photo+1)+' / '+num(files.length);
  $('#kind').textContent=kind;
  list('#strip button').forEach(function(b,j){b.setAttribute('aria-pressed',String(j===photo))});
 }
 function setObject(c){
  selected=c;files=c.dataset.photos.split(' ');
  $('.position').textContent=num(inView.indexOf(c)+1)+' / '+num(inView.length);
  $('#category').textContent=(c.dataset.set==='furniture'?'Croft House':t('柴烧器皿','Wood-fired ceramics'))+'  /  '+label(c.dataset.type);
  $('#object-title').textContent=c.querySelector(english?'.subname':'.primary').textContent;
  $('#translation').textContent=c.querySelector('.subname').textContent;
  $('#desc-zh').textContent=c.querySelector('.note .zh').textContent;
  $('#desc-en').textContent=c.querySelector('.note [lang=en]').textContent;
  var strip=$('#strip');strip.textContent='';
  files.forEach(function(k,i){
   var b=document.createElement('button'),img=document.createElement('img');
   img.src='objects/images/'+k;img.alt='';b.setAttribute('aria-label',imageName(k)+' · '+(i+1));
   b.appendChild(img);b.onclick=function(){show(i)};strip.appendChild(b);
  });
  show(0);viewer.scrollTop=0;
  document.title=$('#object-title').textContent+' | UNICO';
 }
 function close(){
  if(!selected)return;
  var dest=source;selected=null;
  if(viewer.open&&typeof viewer.close==='function')viewer.close();else viewer.removeAttribute('open');
  document.body.style.overflow=savedOverflow;
  document.title=t('家具与器皿','Furniture & Vessels')+' | UNICO';
  if(dest)dest.focus({preventScroll:true});
 }
 function navigate(){
  var route=new URLSearchParams(location.hash.slice(1));
  section=route.get('set')||'all';
  if(section!=='furniture'&&section!=='vessels')section='all';
  type=route.get('type')||'all';
  apply();
  var c=inView.find(function(x){return x.dataset.key===route.get('piece')});
  if(c){
   if(!selected){
    source=c.querySelector('a');savedOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
    if(viewer.showModal)viewer.showModal();else viewer.setAttribute('open','');
    $('#close').focus();
   }
   setObject(c);
  }else close();
 }
 function writeURL(c,push){
  var q=new URLSearchParams();
  if(section!=='all')q.set('set',section);
  if(type!=='all')q.set('type',type);
  if(c)q.set('piece',c.dataset.key);
  var url=location.pathname+location.search+(q.toString()?'#'+q.toString():'');
  if(push)history.pushState({objectOpen:true},'',url);
  else history.replaceState(c?history.state:null,'',url);
  navigate();
 }
 function returnToList(){
  if(history.state&&history.state.objectOpen)history.back();else writeURL(null,false);
 }
 function next(dir){var n=inView.length;writeURL(inView[(inView.indexOf(selected)+dir+n)%n],false)}
 tabs.forEach(function(b){b.onclick=function(){section=b.dataset.set;type='all';writeURL(null,false)}});
 filter.onchange=function(){type=filter.value;writeURL(null,false)};
 $('#works').addEventListener('click',function(e){
  var a=e.target.closest('.open');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();writeURL(a.closest('.card'),true);
 });
 $('#lang').onclick=function(){
  english=!english;var url=new URL(location.href);if(english)url.searchParams.set('lang','en');else url.searchParams.delete('lang');
  history.replaceState(history.state,'',url.href);language();apply();
 };
 $('#prev').onclick=function(){show(photo-1)};$('#next').onclick=function(){show(photo+1)};
 $('#before').onclick=function(){next(-1)};$('#after').onclick=function(){next(1)};
 $('#close').onclick=returnToList;
 viewer.addEventListener('cancel',function(e){e.preventDefault();returnToList()});
 document.addEventListener('keydown',function(e){
  if(!selected)return;
  if(e.key==='Escape'){e.preventDefault();returnToList()}
  if(e.key==='ArrowLeft')show(photo-1);
  if(e.key==='ArrowRight')show(photo+1);
 });
 var start=null;
 $('#image').addEventListener('touchstart',function(e){start=e.touches.length===1?e.touches[0]:null},{passive:true});
 $('#image').addEventListener('touchend',function(e){
  if(!start||e.touches.length)return;
  var dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;start=null;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)show(photo+(dx>0?-1:1));
 },{passive:true});
 window.addEventListener('popstate',navigate);
 $('footer a[href="#top"]').onclick=function(e){e.preventDefault();window.scrollTo(0,0)};
 language();navigate();
 document.body.classList.add('ready');
 $('.controls').hidden=false;
})();
