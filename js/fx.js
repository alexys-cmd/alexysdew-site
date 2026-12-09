/* Light motion: the Let's connect heart beats once when it comes into view.
   Skipped for visitors who ask their device to reduce motion. */
(function(){
  if(!('IntersectionObserver' in window))return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var heart=document.querySelector('.connect-title svg');
  if(!heart)return;
  var box=heart.closest('section,div')||heart;
  var ho=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){setTimeout(function(){heart.classList.add('fx-beat');},350);ho.disconnect();}});},{threshold:0.6});
  ho.observe(box);
})();
