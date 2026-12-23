(function(){
  /* header + menu */
  var head=document.getElementById('head');
  function onScroll(){head.classList.toggle('scrolled',scrollY>40)}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  var menu=document.getElementById('menu'),bg=document.getElementById('burger');
  function setM(o){menu.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''}
  if(bg){bg.addEventListener('click',function(){setM(!menu.classList.contains('open'))});
    menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setM(false)})});
    addEventListener('keydown',function(e){if(e.key==='Escape')setM(false)})}

  /* reveal on scroll */
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    rv.forEach(function(el){io.observe(el)});
  }
  setTimeout(function(){rv.forEach(function(el){el.classList.add('in')})},3000);

  /* client logos: always scrolling, and swipe/drag-able */
  document.querySelectorAll('.marq').forEach(function(m){
    var track=m.querySelector('.marq-t'),paused=false,resumeT=0,last=performance.now(),pos=0,drag=null;
    var slow=matchMedia('(prefers-reduced-motion: reduce)').matches;
    var speed=slow?.012:.045; // px per ms
    function half(){return track.scrollWidth/2}
    function pause(ms){paused=true;clearTimeout(resumeT);resumeT=setTimeout(function(){paused=false;pos=m.scrollLeft},ms||1800)}
    m.addEventListener('mouseenter',function(){paused=true;clearTimeout(resumeT)});
    m.addEventListener('mouseleave',function(){pos=m.scrollLeft;paused=false});
    m.addEventListener('touchstart',function(){pause(2500)},{passive:true});
    m.addEventListener('wheel',function(){pause(2000)},{passive:true});
    m.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;drag={x:e.clientX,s:m.scrollLeft};m.style.cursor='grabbing';pause(4000)});
    addEventListener('pointermove',function(e){if(drag)m.scrollLeft=drag.s-(e.clientX-drag.x)});
    addEventListener('pointerup',function(){if(drag){drag=null;m.style.cursor='';pause(1500)}});
    (function tick(now){
      var dt=Math.min(50,now-last);last=now;
      if(!paused&&!drag){pos+=speed*dt;var h=half();if(h>0&&pos>=h)pos-=h;m.scrollLeft=pos}
      else{var h2=half();if(h2>0&&m.scrollLeft>=h2){m.scrollLeft-=h2}pos=m.scrollLeft}
      requestAnimationFrame(tick);
    })(last);
  });

  /* work filters */
  var grid=document.getElementById('workGrid');
  if(grid){
    var btns=document.querySelectorAll('.filters button');
    var applyF=function(f){grid.querySelectorAll('.wk').forEach(function(w){w.hidden=f==='all'?!w.hasAttribute('data-feat'):w.dataset.ind!==f;if(!w.hidden)w.classList.add('in')});btns.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===f)})};
    btns.forEach(function(b){var n=b.dataset.f==='all'?grid.querySelectorAll('[data-feat]').length:grid.querySelectorAll('[data-ind="'+b.dataset.f+'"]').length;b.insertAdjacentHTML('beforeend','<span>'+n+'</span>');b.addEventListener('click',function(){applyF(b.dataset.f)})});
    applyF('all');
  }

  /* forms (not connected to a backend yet) */
  document.querySelectorAll('form.js-form').forEach(function(f){
    var m=f.querySelector('.form-msg');
    f.addEventListener('submit',function(e){e.preventDefault();
      if(!f.checkValidity()){m.textContent=f.dataset.err||'Please fill in the required fields and tick the box.';return}
      m.textContent=f.dataset.ok||"Thanks! We'll be in touch soon.";f.reset()});
  });
})();
