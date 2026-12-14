/* Keep the gallery on this origin. The existing external shop link stays independent. */
(function(){
 var gallery=document.querySelector('.objects-link'),language=document.getElementById('language');
 if(!gallery||!language)return;
 var sync=function(){gallery.href=document.documentElement.lang==='en'?'objects.html?lang=en':'objects.html'};
 language.addEventListener('click',sync);
 if(location.search==='?lang=en'&&document.documentElement.lang!=='en')language.click();
 sync();
})();
