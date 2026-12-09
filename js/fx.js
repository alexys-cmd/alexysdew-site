/* Light motion: sections fade up on first view; the Let's connect heart beats once.
   Skipped entirely for visitors who ask their device to reduce motion. */
(function(){
  if(!('IntersectionObserver' in window))return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var root=document.documentElement;
  var targets=[].slice.call(document.querySelectorAll('main > section:not(.hero), .connect'));
  targets=targets.filter(function(el,i,a){return a.indexOf(el)===i;});
  // anything already on screen at load stays as it is (no flash)
  var vh=window.innerHeight;
  targets=targets.filter(function(el){return el.getBoundingClientRect().top>vh*0.9;});
  if(!targets.length&&!document.querySelector('.connect-title svg'))return;
  root.classList.add('fx');
  targets.forEach(function(el){el.classList.add('fx-up');});
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      e.target.classList.add('fx-in');
      io.unobserve(e.target);
    });
  },{rootMargin:'0px 0px -12% 0px',threshold:0.08});
  targets.forEach(function(el){io.observe(el);});
  // heart: beat once when the Let's connect box comes into view
  var heart=document.querySelector('.connect-title svg');
  if(heart){
    var box=heart.closest('section,div')||heart;
    var ho=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){setTimeout(function(){heart.classList.add('fx-beat');},350);ho.disconnect();}});},{threshold:0.6});
    ho.observe(box);
  }
})();
