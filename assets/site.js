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

  /* forms: send to /api/enquiry (change 10, 23 Dec) */
  document.querySelectorAll('form.js-form').forEach(function(f){
    var m=f.querySelector('.form-msg'),btn=f.querySelector('button[type=submit]');
    f.addEventListener('submit',function(e){e.preventDefault();
      if(!f.checkValidity()){m.textContent=f.dataset.err||'Please fill in the fields marked * and tick the box.';var bad=f.querySelector(':invalid');if(bad)bad.focus();return}
      var data={kind:f.dataset.kind||'Enquiry',page:location.pathname};
      f.querySelectorAll('input[name],textarea[name]').forEach(function(i){if(i.type!=='checkbox')data[i.name]=i.value});
      btn.disabled=true;btn.setAttribute('aria-busy','true');m.textContent='Sending…';
      fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
        .then(function(r){return r.json().catch(function(){return {ok:false}}).then(function(j){if(!r.ok||!j.ok)throw new Error(j.error||r.status);})})
        .then(function(){m.textContent=f.dataset.ok||"Thanks! We'll call or WhatsApp you within one working day.";f.reset()})
        .catch(function(){m.innerHTML='That didn’t go through. Please try again in a minute, or message us on <a class="lnk" href="https://www.instagram.com/shootingstars_marketinglabs/">Instagram</a>.'})
        .finally(function(){btn.disabled=false;btn.removeAttribute('aria-busy')});
    });
  });
})();

/* change 7 (23 Dec): rotating work tiles. One shown tile at a time flips to a project from the pool. */
(function(){
  var grid=document.getElementById('workGrid');
  if(!grid||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var paused=false,onScreen=false,i=0;
  grid.addEventListener('mouseenter',function(){paused=true});grid.addEventListener('mouseleave',function(){paused=false});
  grid.addEventListener('focusin',function(){paused=true});grid.addEventListener('focusout',function(){paused=false});
  new IntersectionObserver(function(es){onScreen=es[0].isIntersecting}).observe(grid);
  function swap(a,b){var t=a.innerHTML;a.innerHTML=b.innerHTML;b.innerHTML=t;
    ['href','data-ind'].forEach(function(k){var x=a.getAttribute(k);a.setAttribute(k,b.getAttribute(k));b.setAttribute(k,x)})}
  setInterval(function(){
    if(paused||!onScreen||document.hidden)return;
    if(grid.querySelector('.wk[data-feat][hidden]'))return;           // a filter other than "All" is on
    var shown=[].slice.call(grid.querySelectorAll('.wk[data-feat]')),pool=[].slice.call(grid.querySelectorAll('.wk:not([data-feat])'));
    if(!pool.length||!shown.length)return;
    var a=shown[i++%shown.length],b=pool[Math.floor(Math.random()*pool.length)];
    a.classList.add('wk-out');
    setTimeout(function(){swap(a,b);a.classList.remove('wk-out');a.classList.add('wk-in');
      requestAnimationFrame(function(){requestAnimationFrame(function(){a.classList.remove('wk-in')})})},340);
  },3400);
})();

/* change 13 (23 Dec): horizontal cards. On desktop the section holds still and scrolling slides the cards. */
(function(){
  var sec=document.querySelector('.hcards'); if(!sec)return;
  var pin=sec.querySelector('.hc-pin'),view=sec.querySelector('.hc-view'),track=sec.querySelector('.hc-track'),bar=sec.querySelector('.hc-bar span');
  var wide=matchMedia('(min-width:900px)'),still=matchMedia('(prefers-reduced-motion: reduce)'),dist=0,raf=0;
  function setup(){
    if(!wide.matches||still.matches){sec.classList.remove('pin');sec.style.height='';track.style.transform='';return}
    sec.classList.add('pin');
    dist=Math.max(0,track.scrollWidth-view.clientWidth);
    sec.style.height=(innerHeight+dist)+'px';
    update();
  }
  function update(){
    raf=0; if(!sec.classList.contains('pin'))return;
    var r=sec.getBoundingClientRect(),span=r.height-innerHeight,p=span>0?Math.min(1,Math.max(0,-r.top/span)):0;
    track.style.transform='translate3d('+(-p*dist).toFixed(1)+'px,0,0)';
    if(bar)bar.style.transform='scaleX('+p.toFixed(4)+')';
  }
  addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(update)},{passive:true});
  addEventListener('resize',setup); wide.addEventListener('change',setup); still.addEventListener('change',setup);
  addEventListener('load',setup); setup();
  /* keyboard: tabbing to a card scrolls the page so that card slides into view */
  track.addEventListener('focusin',function(e){
    if(!sec.classList.contains('pin'))return;
    var li=e.target.closest('li'); if(!li)return;
    var target=Math.min(dist,Math.max(0,li.offsetLeft-view.clientWidth*0.1));
    var top=sec.getBoundingClientRect().top+scrollY;
    scrollTo({top:top+(dist?target/dist*(sec.offsetHeight-innerHeight):0),behavior:'instant'});
  });
  /* swipe row on phones: the bar follows the swipe */
  view.addEventListener('scroll',function(){if(sec.classList.contains('pin')||!bar)return;var m=view.scrollWidth-view.clientWidth;bar.style.transform='scaleX('+(m>0?view.scrollLeft/m:0)+')'},{passive:true});
})();
