// 5-Stans mockup interactions: sticky header, scroll reveals, parallax, hero slider, small form toys.
(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js'); var root0 = document.documentElement;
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
    function go(n){ slides[i].classList.remove('on'); dots[i].classList.remove('on'); [].forEach.call(slides,function(x){ x.classList.remove('still'); }); i=(n+slides.length)%slides.length; slides[i].classList.add('on'); dots[i].classList.add('on'); clearTimeout(t); t=setTimeout(function(){go(i+1)}, 7000); }
    hero.querySelector('.prev').onclick=function(){go(i-1)}; hero.querySelector('.next').onclick=function(){go(i+1)};
    dots.forEach(function(d,k){ d.onclick=function(){go(k)}; });
    t=setTimeout(function(){go(1)}, 7000);
    hero.slider={n:slides.length, at:function(){return i}, go:go, hold:function(){clearTimeout(t)}, free:function(){clearTimeout(t); t=setTimeout(function(){go(i+1)}, 7000)}};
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
  // forms: the site has no server yet, so a request opens WhatsApp with everything filled in; the same text is ready for email
  document.querySelectorAll('form').forEach(function(f){ f.addEventListener('submit', function(e){ e.preventDefault();
    var RU=root0.lang==='ru', L=[], T=function(el){return el?el.textContent.replace(/\s+/g,' ').trim():''}, add=function(k,v){ if(v) L.push(k?k+': '+v:v); }, rv=f.id==='review-form';
    add('', rv ? (RU?'Отзыв с сайта 5-Stans':'Review from the 5-Stans website') : (RU?'Заявка с сайта 5-Stans':'Request from the 5-Stans website'));
    if(!rv) document.querySelectorAll('.dy-row').forEach(function(r){ add(T(r.querySelector('.dy-h b')), [].map.call(r.querySelectorAll('input:checked'),function(i){return T(i.parentElement)}).join(', ')); });
    if(!rv && !document.querySelector('.dy-row')) add('Интересы', [].map.call(document.querySelectorAll('.picked'),T).join(', '));
    f.querySelectorAll('.fr,.field,.rv-row2 input,.rv-row3 input,.rrow,.rv-overall').forEach(function(r){
      if(r.tagName==='INPUT'){ add(r.placeholder.replace(' *',''), r.value.trim()); return; }
      if(r.classList.contains('rrow')){ var c=r.querySelector('.cm input'); add(T(r.querySelector('.lab b')), T(r.querySelector('.scale .on'))+(c&&c.value.trim()?' — '+c.value.trim():'')); return; }
      if(r.classList.contains('rv-overall')){ add(T(r.querySelector('h3')), r.querySelector('textarea').value.trim()); return; }
      var k=T(r.querySelector('label')).replace(' *',''), v=[];
      if(r.querySelector('.rt')) r.querySelectorAll('.rt').forEach(function(t){ var n=T(t.querySelector('.stepper span')); if(+n) v.push(T(t.firstElementChild)+' × '+n); });
      else { r.querySelectorAll('.stepper>span').forEach(function(n){ v.push(T(n)); }); r.querySelectorAll('.cks input:checked').forEach(function(i){ v.push(T(i.parentElement)); }); r.querySelectorAll('.seg .on').forEach(function(n){ v.push(T(n)); });
        r.querySelectorAll('select,textarea,input:not([type=checkbox]):not([type=radio])').forEach(function(i){ if(i.tagName==='SELECT' && !i.selectedIndex) return; if(i.value.trim() && i.value!=='other') v.push(i.value.trim()); }); }
      add(k, v.join(', ')); });
    var txt=L.join('\n'), ok=f.querySelector('.sent'), m=f.querySelector('[data-mail]');
    if(m) m.href='mailto:5.stans.pro@gmail.com?subject='+encodeURIComponent(L[0])+'&body='+encodeURIComponent(txt.replace(/\n/g,'\r\n'));
    window.open('https://wa.me/77471110727?text='+encodeURIComponent(txt),'_blank','noopener');
    if(ok) ok.hidden=false; }); });

  // v4: "More" reveals the rest of the icons in a row
  document.querySelectorAll('[data-more]').forEach(function(b){ b.addEventListener('click', function(){ var set=b.previousElementSibling; if(set){ set.hidden=false; } b.remove(); }); });
  // v4: header colour variants (preview only) — Daniil's list of 25.12; "b" = navy text on a light bar, "a" = cream text on a dark one
  (function(){
    var C=[['sand','Sand','#F3ECE0','b'],['ivory','Ivory','#FAF8F3','b'],['champagne','Champagne','#F3EBDD','b'],['alabaster','Alabaster','#F5F4EF','b'],['cashmere','Cashmere','#E8DFD2','b'],['midnight','Midnight Blue','#192F43','a'],['petroleum','Deep Petroleum','#183B3E','a']];
    var root=document.documentElement, q=(location.search.match(/[?&]hc=(\w+)/)||[])[1], v; try{ v=localStorage.getItem('hc8') }catch(e){}
    function pick(k){ return C.filter(function(c){return c[0]===k})[0]; }
    var box=document.createElement('div'); box.className='hv-pick'; box.setAttribute('role','group'); box.setAttribute('aria-label','Header colour');
    box.innerHTML='<span></span>'+C.map(function(c){return '<button type="button" data-v="'+c[0]+'" title="'+c[1]+'" aria-label="'+c[1]+'" style="background:'+c[2]+'"></button>'}).join('');
    function set(k){ var c=pick(k)||pick('midnight'); root.setAttribute('data-hc',c[0]); root.setAttribute('data-hv',c[3]); root.style.setProperty('--hb',c[2]); try{localStorage.setItem('hc8',c[0])}catch(e){}
      box.firstChild.textContent=c[1]; [].forEach.call(box.querySelectorAll('button'),function(b){ b.classList.toggle('on',b.dataset.v===c[0]); b.setAttribute('aria-pressed',b.dataset.v===c[0]); }); }
    box.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return;
      if(matchMedia('(max-width:760px)').matches && !box.classList.contains('open')){ box.classList.add('open'); return; }
      set(b.dataset.v); var h=document.querySelector('.site-header:not(.solid)'); if(h) h.classList.add('fixed'); });   // over a photo the bar is clear, so show the colour at once
    document.addEventListener('click',function(e){ if(!box.contains(e.target)) box.classList.remove('open'); });
    document.body.appendChild(box); set(pick(q)?q:v);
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
// v8: the slide follows the finger on the home hero (Коррекции №8)
(function(){
  var h=document.querySelector('[data-slider]'), S=h&&h.slider; if(!S) return;
  var sl=h.querySelectorAll('.slide'), x0=null, y0, t0, dir=0, dx=0, W, busy=false, cur, nb;
  function put(el,x,ms){ el.style.transition=ms?'transform '+ms+'ms cubic-bezier(.22,.8,.3,1)':'none'; el.style.transform='translate3d('+x+'px,0,0)'; }
  function clean(){ [].forEach.call(sl,function(e){ e.classList.remove('mv'); e.style.transition=e.style.transform=''; }); nb=null; }
  function side(d){ var n=sl[(S.at()+d+S.n)%S.n]; if(n===nb) return; if(nb){ nb.classList.remove('mv'); nb.style.transform=''; } nb=n; nb.classList.add('mv','still'); }
  h.addEventListener('touchstart',function(e){ if(busy||e.touches.length!==1||e.target.closest('.dots,.arr')) return; x0=e.touches[0].clientX; y0=e.touches[0].clientY; t0=Date.now(); dir=0; dx=0; W=h.clientWidth; cur=sl[S.at()]; },{passive:true});
  h.addEventListener('touchmove',function(e){ if(x0===null) return; var p=e.touches[0]; dx=p.clientX-x0; var dy=p.clientY-y0;
    if(!dir){ if(Math.abs(dx)<8&&Math.abs(dy)<8) return; if(Math.abs(dy)>=Math.abs(dx)){ x0=null; return; } dir=1; S.hold(); cur.classList.add('mv'); }
    var d=dx<0?1:-1; side(d); put(cur,dx,0); put(nb,dx+d*W,0); },{passive:true});
  function end(){ if(x0===null) return; x0=null; if(!dir) return; var d=dx<0?1:-1, ok=Math.abs(dx)>W*.22||(Math.abs(dx)>30&&Date.now()-t0<260); busy=true;
    put(cur,ok?-d*W:0,300); put(nb,ok?0:d*W,300);
    setTimeout(function(){ var n=nb; if(ok){ cur.style.transition='none'; S.go(S.at()+d); n.classList.add('still'); cur.classList.add('still'); } else S.free(); void h.offsetWidth; clean(); busy=false; },310); }
  h.addEventListener('touchend',end,{passive:true}); h.addEventListener('touchcancel',end,{passive:true});
})();
// v6: phone with a required country code
(function(){
  var cc=document.querySelector('.cc'); if(!cc) return;
  var C=[['Argentina',54],['Armenia',374],['Australia',61],['Austria',43],['Azerbaijan',994],['Bahrain',973],['Belarus',375],['Belgium',32],['Brazil',55],['Bulgaria',359],['Canada',1],['Chile',56],['China',86],['Colombia',57],['Croatia',385],['Cyprus',357],['Czech Republic',420],['Denmark',45],['Egypt',20],['Estonia',372],['Finland',358],['France',33],['Georgia',995],['Germany',49],['Greece',30],['Hong Kong',852],['Hungary',36],['Iceland',354],['India',91],['Indonesia',62],['Iran',98],['Ireland',353],['Israel',972],['Italy',39],['Japan',81],['Kazakhstan',7],['Kuwait',965],['Kyrgyzstan',996],['Latvia',371],['Lithuania',370],['Luxembourg',352],['Malaysia',60],['Malta',356],['Mexico',52],['Mongolia',976],['Netherlands',31],['New Zealand',64],['Norway',47],['Oman',968],['Pakistan',92],['Peru',51],['Philippines',63],['Poland',48],['Portugal',351],['Qatar',974],['Romania',40],['Russia',7],['Saudi Arabia',966],['Singapore',65],['Slovakia',421],['Slovenia',386],['South Africa',27],['South Korea',82],['Spain',34],['Sweden',46],['Switzerland',41],['Taiwan',886],['Tajikistan',992],['Thailand',66],['Turkey',90],['Turkmenistan',993],['Ukraine',380],['United Arab Emirates',971],['United Kingdom',44],['United States',1],['Uzbekistan',998],['Vietnam',84]];
  var sel=cc.querySelector('select'), lab=cc.querySelector('b'), inp=document.getElementById('d-phone');
  sel.innerHTML='<option value="" selected disabled>Country code</option>'+C.map(function(c){return '<option value="+'+c[1]+'">'+c[0]+' (+'+c[1]+')</option>'}).join('')+'<option value="other">Other — type the code in the number</option>';
  function upd(){ var v=sel.value; cc.classList.toggle('empty',!v); lab.textContent=!v?'Code':(v==='other'?'+':v); inp.placeholder=v==='other'?'+ country code and number':'Phone number'; if(v) inp.closest('.fi').classList.remove('bad'); }
  sel.addEventListener('change',upd); upd();
  inp.addEventListener('input',function(){ var v=inp.value; if(/^\+/.test(v)&&sel.value!=='other'){ sel.value='other'; upd(); } inp.value=v.replace(/[^\d+\s()-]/g,''); });
  var btn=document.querySelector('.btn-send'), note;
  if(btn) btn.addEventListener('click',function(e){
    var ph=inp.value.replace(/\D/g,''), ok=!ph||(sel.value&&sel.value!=='other'?ph.length>=6:/^\+\d{7,}/.test(inp.value.replace(/[\s()-]/g,'')));
    var f=inp.closest('.fi'); f.classList.toggle('bad',!ok);
    if(!note){ note=document.createElement('p'); note.className='form-note'; f.closest('.fi2').appendChild(note); }
    note.textContent=ok?'':'Please choose your country code so we can call or message you back.';
    if(!ok){ e.preventDefault(); sel.focus(); }
  });
})();
