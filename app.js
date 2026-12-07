// 5-Stans mockup interactions: sticky header, scroll reveals, parallax, hero slider, small form toys.
(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');
  // reveal: elements already on screen show at once, the rest animate as they arrive
  var els = [].slice.call(document.querySelectorAll('.reveal,.stagger'));
  function show(el){ el.classList.add('in'); }
  if (!('IntersectionObserver' in window) || reduce) { els.forEach(show); }
  else {
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ show(e.target); io.unobserve(e.target);} }); }, {rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){ var r=el.getBoundingClientRect(); if(r.top < innerHeight) show(el); else io.observe(el); });
    setTimeout(function(){ els.forEach(show); }, 6000); // safety net
  }
  // header turns solid after the hero
  var h = document.querySelector('.site-header:not(.solid)');
  if (h) { var on=false; addEventListener('scroll', function(){ var s = scrollY > Math.min(520, innerHeight*0.5); if(s!==on){ on=s; h.classList.toggle('fixed', s);} }, {passive:true}); }
  // parallax
  var px = [].slice.call(document.querySelectorAll('[data-parallax]'));
  if (px.length && !reduce) addEventListener('scroll', function(){ px.forEach(function(el){ var r=el.parentElement.getBoundingClientRect(); var k=parseFloat(el.dataset.parallax)||.15; el.style.transform='translate3d(0,'+(-r.top*k)+'px,0) scale(1.15)'; }); }, {passive:true});
  // hero slider
  var hero = document.querySelector('[data-slider]');
  if (hero) {
    var slides = hero.querySelectorAll('.slide'), dots = hero.querySelectorAll('.dots button'), i = 0, t;
    function go(n){ slides[i].classList.remove('on'); dots[i].classList.remove('on'); i=(n+slides.length)%slides.length; slides[i].classList.add('on'); dots[i].classList.add('on'); clearTimeout(t); t=setTimeout(function(){go(i+1)}, 7000); }
    hero.querySelector('.prev').onclick=function(){go(i-1)}; hero.querySelector('.next').onclick=function(){go(i+1)};
    dots.forEach(function(d,k){ d.onclick=function(){go(k)}; });
    t=setTimeout(function(){go(1)}, 7000);
  }
  // steppers
  document.querySelectorAll('.stepper').forEach(function(s){ var v=s.querySelector('span'); var b=s.querySelectorAll('button');
    b[0].onclick=function(){ v.textContent=Math.max(0,+v.textContent-1); }; b[1].onclick=function(){ v.textContent=+v.textContent+1; }; });
  // selectable tiles
  document.querySelectorAll('[data-pick]').forEach(function(el){ el.addEventListener('click', function(){ el.classList.toggle('picked'); el.setAttribute('aria-pressed', el.classList.contains('picked')); }); });
  // tabs (faq sidebar)
  document.querySelectorAll('[data-tab]').forEach(function(a){ a.addEventListener('click', function(){ document.querySelectorAll('[data-tab]').forEach(function(x){x.classList.remove('on')}); a.classList.add('on'); }); });
  document.querySelectorAll(".seg,.pills,.scale").forEach(function(g){ g.addEventListener("click", function(e){ var s=e.target.closest("span"); if(!s||s.parentElement!==g) return; g.querySelectorAll(":scope>span").forEach(function(x){x.classList.remove("on")}); s.classList.add("on"); }); });
  // mobile menu
  var bg = document.querySelector('.burger');
  if (bg) { bg.onclick = function(){ var o = document.documentElement.classList.toggle('nav-open'); bg.setAttribute('aria-expanded', o); };
    document.querySelectorAll('.menu a').forEach(function(a){ a.addEventListener('click', function(){ document.documentElement.classList.remove('nav-open'); }); }); }
  // forms never leave the page
  document.querySelectorAll('form').forEach(function(f){ f.addEventListener('submit', function(e){ e.preventDefault(); var ok=f.querySelector('.sent'); if(ok){ ok.hidden=false; } }); });

  // v4: "More" reveals the rest of the icons in a row
  document.querySelectorAll('[data-more]').forEach(function(b){ b.addEventListener('click', function(){ var set=b.previousElementSibling; if(set){ set.hidden=false; } b.remove(); }); });
  // v4: header colour variants (preview only) — A stone, B sand, C olive
  (function(){
    var q=(location.search.match(/[?&]hv=([ab])/)||[])[1]; var v=q||localStorage.getItem('hv')||'a'; if(v==='c') v='a';
    function set(x){ v=x; document.documentElement.setAttribute('data-hv',x); try{localStorage.setItem('hv',x)}catch(e){} [].forEach.call(document.querySelectorAll('.hv-pick button'),function(b){b.classList.toggle('on',b.dataset.v===x)}); }
    var box=document.createElement('div'); box.className='hv-pick';
    box.innerHTML='<span>Header colour</span><button data-v="a" title="Stone" style="background:#625A4C"></button><button data-v="b" title="Sand" style="background:#F3ECE0;box-shadow:inset 0 0 0 1px #d8ccb7"></button>';
    box.addEventListener('click',function(e){ var b=e.target.closest('button'); if(b) set(b.dataset.v); });
    document.body.appendChild(box); set(v);
  })();
})();
// v5: rooms — number of rooms, then a type for each room
(function(){
  var st=document.querySelector('[data-rooms]'), box=document.getElementById('rooms');
  if(!st||!box) return;
  var v=st.querySelector('span'), T=['Double','Twin','Single','Triple'];
  function draw(){
    var n=Math.min(10,Math.max(1,+v.textContent||1)); v.textContent=n;
    var keep=[].map.call(box.querySelectorAll('.room'),function(r){var c=r.querySelector('input:checked');return c?c.value:'Double'});
    var h='';
    for(var i=0;i<n;i++){ var cur=keep[i]||'Double';
      h+='<div class="room">'+(n>1?'<b>Room '+(i+1)+'</b>':'')+'<div class="cks">'+T.map(function(t){return '<label class="ck"><input type="radio" name="room'+i+'" value="'+t+'"'+(t===cur?' checked':'')+'>'+t+'</label>'}).join('')+'</div></div>';
    }
    box.innerHTML=h;
  }
  st.addEventListener('click',function(e){ if(e.target.closest('button')) setTimeout(draw,0); });
  draw();
})();
// v5: date range calendar for "Travel dates"
(function(){
  var inp=document.querySelector('[data-cal]'); if(!inp) return;
  var wrap=inp.closest('.fi'); wrap.classList.add('has-cal');
  var M=['January','February','March','April','May','June','July','August','September','October','November','December'];
  var today=new Date(); today.setHours(0,0,0,0);
  var view=new Date(today.getFullYear(),today.getMonth(),1), s=null, e=null, cal=null;
  function fmt(d){return d.getDate()+' '+M[d.getMonth()].slice(0,3)+' '+d.getFullYear()}
  function render(){
    var y=view.getFullYear(), m=view.getMonth(), first=(new Date(y,m,1).getDay()+6)%7, days=new Date(y,m+1,0).getDate();
    var h='<div class="cal-h"><button type="button" data-n="-1" aria-label="Previous month">‹</button><span>'+M[m]+' '+y+'</span><button type="button" data-n="1" aria-label="Next month">›</button></div><div class="cal-g">';
    ['Mo','Tu','We','Th','Fr','Sa','Su'].forEach(function(d){h+='<i>'+d+'</i>'});
    for(var k=0;k<first;k++) h+='<span></span>';
    for(var d=1;d<=days;d++){ var dt=new Date(y,m,d), c=[];
      if(s&&+dt===+s)c.push('s'); if(e&&+dt===+e)c.push('e'); if(s&&e&&dt>s&&dt<e)c.push('in');
      h+='<button type="button" data-d="'+d+'" class="'+c.join(' ')+'"'+(dt<today?' disabled':'')+'>'+d+'</button>'; }
    h+='</div><div class="cal-f"><span>'+(s&&!e?'Now pick the last day':(s&&e?fmt(s)+' – '+fmt(e):'Pick the first day'))+'</span><button type="button" data-x>Clear</button></div>';
    cal.innerHTML=h;
  }
  function open(){ if(cal) return; cal=document.createElement('div'); cal.className='cal'; wrap.appendChild(cal); render();
    cal.addEventListener('click',function(ev){ ev.stopPropagation(); var b=ev.target.closest('button'); if(!b) return;
      if(b.dataset.n){ view=new Date(view.getFullYear(),view.getMonth()+(+b.dataset.n),1); render(); return; }
      if(b.hasAttribute('data-x')){ s=e=null; inp.value=''; render(); return; }
      var dt=new Date(view.getFullYear(),view.getMonth(),+b.dataset.d);
      if(!s||e||dt<s){ s=dt; e=null; render(); }
      else { e=dt; inp.value=fmt(s)+' – '+fmt(e); render(); setTimeout(close,250); }
    }); }
  function close(){ if(cal){ cal.remove(); cal=null; } }
  wrap.addEventListener('click',function(ev){ ev.stopPropagation(); open(); });
  document.addEventListener('click',close);
  document.addEventListener('keydown',function(ev){ if(ev.key==='Escape') close(); });
})();
