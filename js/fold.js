/* Textes dépliables avec défilement fluide */
(function(){
function set(d,open){var body=d.querySelector('.ag-fold-body');
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!body.animate){d.open=open;return;}
var from=d.open?body.getBoundingClientRect().height:0;if(d.anim)d.anim.cancel();if(open)d.open=true;
var to=open?body.scrollHeight:0;body.style.overflow='hidden';d.classList.toggle('closing',!open);
d.anim=body.animate([{height:from+'px',opacity:from?1:0},{height:to+'px',opacity:to?1:0}],{duration:450,easing:'cubic-bezier(.4,0,.2,1)'});
d.anim.onfinish=function(){d.open=open;body.style.overflow='';d.classList.remove('closing');d.anim=null;};}
var all='.ag-bloc,.ag-bio,.ag-more';
document.querySelectorAll(all).forEach(function(d){d.querySelector('summary').addEventListener('click',function(e){e.preventDefault();set(d,!d.open||d.classList.contains('closing'));});});
var b=document.querySelector('.ag-all button');
if(b)b.addEventListener('click',function(){var o=b.classList.toggle('open');document.querySelectorAll(all).forEach(function(d){set(d,o);});});
})();
