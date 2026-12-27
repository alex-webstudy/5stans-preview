// 5-Stans — tours menu (Exclusive · Multi-Country · Kazakhstan), catalogue filters, itinerary rail, quote prefill. 17.12.2026
(function(){
  var T = window.TOURS || {}; if (!T['1']) return;
  var RU = document.documentElement.lang === 'ru';
  var A = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var CH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  function e(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }
  function days(n){ return n + (n === 1 ? ' day' : ' days'); }
  function route(t){ return t.a === t.b ? t.a + ' round trip' : t.a + ' → ' + t.b; }
  // cover tile: photo + title + duration
  function cover(id, sub, ct){ var t = T[id]; return '<a class="mm-cover" href="'+t.u+'"><span class="ph" style="background-image:url('+t.i+')"></span><b>'+e(t.t)+'</b>'+(ct ? '<strong>'+e(t.c)+'</strong>' : '')+'<small>'+e(sub || days(t.d)+' · '+route(t))+'</small></a>'; }
  // compact row: duration · start → finish
  function row(id, label){ var t = T[id]; return '<a class="mm-row" href="'+t.u+'"><span><b>'+e(label || t.t)+'</b><small>'+days(t.d)+' · '+e(route(t))+'</small></span>'+A+'</a>'; }
  function region(title, img, sub, rows){ return '<div class="mm-region"><span class="ph" style="background-image:url('+img+')"></span><div><h5>'+e(title)+'</h5><p>'+sub+'</p>'+rows+'</div></div>'; }
  function vrow(id){ var t = T[id]; return '<a class="mm-row" href="'+t.u+'"><span><b>'+days(t.d)+'</b><small>'+e(route(t))+'</small></span>'+A+'</a>'; }

  function count(p){ return Object.keys(T).filter(function(k){ return T[k].g.indexOf(p) === 0; }).length; }
  function trio(ids, hash, label){ return '<div class="mm-grid3">'+ids.map(function(i){ return cover(i); }).join('')+'</div><a class="mm-all" href="tours.html#'+hash+'">'+label+' '+A+'</a>'; }
  function ctr(id){ return '<strong>'+e(T[id].c)+'</strong>'; }
  var EXCL = '<div class="mm-grid4">' + cover('20') + cover('22') + cover('34') + cover('37') + '</div>';
  var MC = {
    '2': '<div class="mm-regions">'
       + region('Tian Shan Mountains', T['26'].i, ctr('24'), vrow('24')+vrow('27')+vrow('25')+vrow('26')+vrow('30'))
       + region('Pamir Highway', T['22'].i, ctr('22'), vrow('22')+vrow('28')+vrow('23'))
       + '</div>',
    '3': '<div class="mm-regions three">'
       + region('Silk Road Cities & Tian Shan', T['35'].i, ctr('35'), vrow('35')+vrow('33')+vrow('36'))
       + region('Tien Shan to the Fann Mountains', T['31'].i, ctr('31'), row('32','Express · 9 days')+row('31','Full route · 17 days'))
       + region('Full Pamir & Tian Shan Express', T['29'].i, ctr('29'), vrow('29'))
       + '</div>',
    '45': '<div class="mm-grid3">' + cover('16', 0, 1) + cover('17', 0, 1) + cover('20', 0, 1) + '</div>'
  };
  // three best sellers in every group; the full list is one click away
  var KZ = {
    'day': trio(['1','5','8'], 'kazakhstan-1', 'View all day trips'),
    '24': trio(['13','14','15'], 'kazakhstan-2-4', 'View all 2–4 day journeys'),
    '510': trio(['18','21','9'], 'kazakhstan-5-10', 'View all 5–10 day journeys')
  };
  function sidePanel(tabs, panes, all){
    var s = '<div class="mm-side"><a class="mm-allk" href="'+all[0]+'"><b>'+all[1]+'</b><small>'+all[2]+' journeys</small></a>', p = '<div class="mm-panes">';
    tabs.forEach(function(x, i){ s += '<button type="button" class="'+(i?'':'on')+'" data-p="'+x[0]+'"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>'; p += '<div class="mm-pane'+(i?'':' on')+'" data-p="'+x[0]+'">'+panes[x[0]]+'</div>'; });
    return '<div class="mm-split">' + s + '</div>' + p + '</div></div>';
  }
  var L = RU ? {ex:'Exclusive', mc:'Multi-Country', kz:'Kazakhstan', all:'Все туры'} : {ex:'Exclusive', mc:'Multi-Country', kz:'Kazakhstan', all:'All journeys'};
  var PANELS = [
    ['ex', L.ex, '<div class="mm-head"><h4>Exclusive</h4><p>Our flagship journeys</p></div>' + EXCL],
    ['mc', L.mc, sidePanel([['2','2 countries','8 journeys'],['3','3 countries','6 journeys'],['45','4–5 countries','3 journeys']], MC, ['tours.html#multi-country','All Multi-Country tours',count('mc')])],
    ['kz', L.kz, sidePanel([['day','Day trips',count('kz-day')+' journeys'],['24','2–4 days',count('kz-2-4')+' journeys'],['510','5–10 days',count('kz-5-10')+' journeys']], KZ, ['tours.html#kazakhstan','All Kazakhstan tours',count('kz')])]
  ];

  document.querySelectorAll('.site-header .menu').forEach(function(menu){
    if (menu.querySelector('.tm')) return;
    var first = menu.firstElementChild, frag = '';
    PANELS.forEach(function(p){
      frag += '<li class="tm" data-tm="'+p[0]+'"><a href="tours.html#'+({ex:'exclusive',mc:'multi-country',kz:'kazakhstan'})[p[0]]+'" aria-haspopup="true" aria-expanded="false">'+p[1]+CH+'</a>'
            + '<div class="mega"><div class="mega-in">'+p[2]+(p[0] === 'ex' ? '<a class="mm-foot" href="tours.html">'+L.all+' · '+Object.keys(T).length+' '+A+'</a>' : '')+'</div></div></li>';
    });
    first.insertAdjacentHTML('beforebegin', frag);
  });

  var mobile = function(){ return matchMedia('(max-width:1100px)').matches; };
  var closeT, openT;
  function closeAll(except){ document.querySelectorAll('.tm.open').forEach(function(li){ if(li!==except){ li.classList.remove('open'); li.firstElementChild.setAttribute('aria-expanded','false'); } }); }
  document.querySelectorAll('.tm').forEach(function(li){
    var a = li.firstElementChild;
    // opens only when the pointer rests on the tab, closes at once when it leaves (Коррекции №7)
    li.addEventListener('mouseenter', function(){ if(mobile()) return; clearTimeout(closeT); clearTimeout(openT); if(li.classList.contains('open')) return;
      openT = setTimeout(function(){ closeAll(li); li.classList.add('open'); a.setAttribute('aria-expanded','true'); }, document.querySelector('.tm.open') ? 60 : 170); });
    li.addEventListener('mouseleave', function(){ if(mobile()) return; clearTimeout(openT); closeT = setTimeout(function(){ li.classList.remove('open'); a.setAttribute('aria-expanded','false'); }, 40); });
    // mouse: a click opens the page with the cards; finger: the first tap opens the list (Коррекции №9)
    a.addEventListener('click', function(ev){ if (!mobile() && matchMedia('(hover:hover)').matches) { clearTimeout(openT); setTimeout(closeAll, 60); return; } ev.preventDefault(); ev.stopImmediatePropagation(); var o = !li.classList.contains('open'); closeAll(); li.classList.toggle('open', o); a.setAttribute('aria-expanded', String(o)); });
    a.addEventListener('keydown', function(ev){ if(ev.key==='Escape'){ li.classList.remove('open'); a.focus(); } });
    li.addEventListener('keydown', function(ev){ if(ev.key==='Escape'){ li.classList.remove('open'); a.setAttribute('aria-expanded','false'); a.focus(); } });
    // side tabs: hover on desktop, tap on touch
    li.querySelectorAll('.mm-side button').forEach(function(b){
      function act(){ var box = b.closest('.mm-split'); box.querySelectorAll('.mm-side button').forEach(function(x){ x.classList.toggle('on', x===b); });
        box.querySelectorAll('.mm-pane').forEach(function(p){ p.classList.toggle('on', p.dataset.p===b.dataset.p); }); }
      b.addEventListener('click', act); b.addEventListener('mouseenter', function(){ if(!mobile()) act(); });
    });
  });
  document.addEventListener('click', function(ev){ if(!ev.target.closest('.tm')) closeAll(); });
  // safety net: whatever opened a panel, it closes as soon as the pointer is elsewhere or leaves the window
  document.addEventListener('mousemove', function(ev){ if (mobile() || !document.querySelector('.tm.open') || ev.target.closest('.tm')) return; clearTimeout(closeT); closeT = setTimeout(closeAll, 40); });
  document.documentElement.addEventListener('mouseleave', function(){ if (!mobile()) closeAll(); });
  // phone: Info folds and unfolds like the tour tabs
  document.querySelectorAll('.site-header .menu>li>.dropdown').forEach(function(d){ var li = d.parentElement, a = li.firstElementChild; li.classList.add('has-dd'); a.setAttribute('aria-expanded', 'false');
    a.addEventListener('click', function(ev){ if (!mobile()) return; ev.preventDefault(); ev.stopImmediatePropagation(); closeAll(); a.setAttribute('aria-expanded', String(li.classList.toggle('dd-open'))); }); });

  // catalogue filters (tours.html)
  var cat = document.querySelector('.tours-cat');
  if (cat) {
    var f = {country:'', dur:''}, more = false, box = cat.querySelector('.cat-more'), all = [].slice.call(cat.querySelectorAll('.ticket'));
    function pick(k, v){ var g = cat.querySelector('.flt[data-k="'+k+'"]'); g.querySelectorAll('span').forEach(function(x){ x.classList.toggle('on', x.dataset.v === v); }); f[k] = v; var on = g.querySelector('.on'); if (on && g.scrollWidth > g.clientWidth) g.scrollLeft = on.offsetLeft - g.offsetLeft - 20; }
    cat.querySelectorAll('.flt').forEach(function(g){ g.addEventListener('click', function(ev){ var s = ev.target.closest('span'); if(!s) return; more = false; pick(g.dataset.k, s.dataset.v); apply(); }); });
    box.firstElementChild.addEventListener('click', function(){ more = true; apply(); });
    // a country shows its own journeys; routes that also cross other countries open with one more click (Коррекции №9)
    function apply(){ var c = f.country, one = c && c !== 'multi', any = 0;
      function D(t){ return !f.dur || t.dataset.d === f.dur; }
      function uniq(q){ var h = {}; return all.filter(q).filter(function(t){ var u = t.getAttribute('href'); return h[u] ? false : (h[u] = true); }).length; }
      var own = one ? uniq(function(t){ return D(t) && t.dataset.c === c; }) : 0, oth = one ? uniq(function(t){ return D(t) && t.dataset.c !== c && t.dataset.c.split('|').indexOf(c) > -1; }) : 0;
      cat.querySelectorAll('.cat-sec').forEach(function(sec){ var n = 0, ex = sec.id === 'exclusive';
        sec.querySelectorAll('.cat-sub').forEach(function(sub){ var m = 0;
          sub.querySelectorAll('.ticket').forEach(function(t){ var cs = t.dataset.c.split('|'), ok = D(t) && (!c || !ex && (one ? t.dataset.c === c || (more || !own) && cs.indexOf(c) > -1 : cs.length > 1)); t.hidden = !ok; if (ok) m++; });
          sub.hidden = !m; n += m; });
        sec.hidden = !n; any += n; sec.style.order = one && sec.dataset.s === 'multi-country' ? 3 : ''; sec.querySelector('.cat-n').textContent = n + (n===1?' journey':' journeys'); });
      box.hidden = !(own && oth && !more); if (!box.hidden) box.firstElementChild.innerHTML = (oth === 1 ? '1 multi-country journey also visits ' : oth + ' multi-country journeys also visit ') + c + ' ' + A;
      cat.querySelector('.cat-empty').hidden = !!any; }
    function fromHash(){ var m = location.hash.match(/^#(kazakhstan|multi-country)(?:-(1|2-4|5-10))?$/); if (!m) return; more = false; pick('country', m[1] === 'kazakhstan' ? 'Kazakhstan' : 'multi'); pick('dur', m[2] || ''); apply();
      requestAnimationFrame(function(){ var h = document.querySelector('.site-header'); scrollTo({top: cat.getBoundingClientRect().top + scrollY - h.getBoundingClientRect().height + 2, behavior: 'instant'}); }); }
    addEventListener('hashchange', fromHash); fromHash(); addEventListener('load', function(){ if (scrollY < 40) fromHash(); });
  }

  // sticky bars sit under the fixed header
  var hdr = document.querySelector('.site-header'), railBox = document.querySelector('.rail'), root = document.documentElement.style;
  function hh(){ var ps = hdr && getComputedStyle(hdr).position, f = ps === 'fixed' || ps === 'sticky';
    root.setProperty('--hh', (f ? hdr.offsetHeight : 0) + 'px');
    if (railBox) root.setProperty('--railh', railBox.offsetHeight + 'px'); }
  if (hdr) { addEventListener('scroll', hh, {passive:true}); addEventListener('resize', hh); hh();
    if (window.MutationObserver) new MutationObserver(hh).observe(hdr, {attributes:true, attributeFilter:['class']});
    if (window.ResizeObserver) new ResizeObserver(hh).observe(hdr, {box:'border-box'}); }

  // itinerary rail (tour pages): a tap brings exactly that day under the bar and marks it
  var rail = document.querySelector('.rail .stops');
  if (rail && rail.querySelector('.stop') && !rail.querySelector('.stop[data-day]')) {
    var links = [].slice.call(rail.querySelectorAll('.stop')), secs = links.map(function(a){ return document.querySelector(a.getAttribute('href')); }),
        counter = document.querySelector('.rail .counter'), total = links.length, base = counter.textContent, pend = false, lock = -1, lockT, cur = -2, GAP = 12;
    var bar = function(){ return Math.round(hdr.getBoundingClientRect().height + railBox.getBoundingClientRect().height); };           // header is always fixed by the time we get there
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function mark(idx){ if (idx === cur) return; cur = idx;
      links.forEach(function(a, i){ a.setAttribute('aria-current', String(i===idx)); a.classList.toggle('seen', i<=idx); });
      counter.textContent = idx >= 0 ? 'Day ' + (idx+1) + ' of ' + total : base;
      if (idx >= 0) { var a = links[idx]; rail.scrollTo({left: a.offsetLeft - rail.clientWidth/2 + a.offsetWidth/2, behavior: still ? 'auto' : 'smooth'}); } }
    function upd(){ pend = false; if (lock >= 0) return; var line = bar() + GAP + 40, idx = -1;
      secs.forEach(function(s, i){ if (s && s.getBoundingClientRect().top <= line) idx = i; }); mark(idx); }
    function topOf(i){ return Math.round(secs[i].getBoundingClientRect().top + scrollY - bar() - GAP); }
    function release(){ clearTimeout(lockT); if (lock < 0) return; var y = topOf(lock);
      if (Math.abs(y - scrollY) > 3 && y < document.documentElement.scrollHeight - innerHeight) scrollTo({top: y, behavior: 'instant'});
      lockT = setTimeout(function(){ lock = -1; }, 120); }
    function settle(){ clearTimeout(lockT); lockT = setTimeout(release, 160); }          // the page stopped moving
    links.forEach(function(a, i){ a.addEventListener('click', function(ev){ if (!secs[i]) return; ev.preventDefault(); lock = i; mark(i);
      scrollTo({top: topOf(i), behavior: still ? 'instant' : 'smooth'}); settle(); history.replaceState(null, '', a.getAttribute('href')); }); });
    ['wheel','touchstart'].forEach(function(n){ addEventListener(n, function(ev){ if (lock >= 0 && !ev.target.closest('.stops')) { clearTimeout(lockT); lock = -1; } }, {passive:true}); });
    addEventListener('scroll', function(){ if (lock >= 0) settle(); if(!pend){ pend = true; requestAnimationFrame(upd); } }, {passive:true}); upd();
  }

  // one-day programme: the track draws itself down the page, every stop brings its photo (Коррекции №7)
  document.querySelectorAll('.trk').forEach(function(w){
    var line = w.querySelector('.trk-line b'), st = [].slice.call(w.querySelectorAll('.trk-step')), wait = false;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { line.style.transform = 'none'; st.forEach(function(s){ s.classList.add('in'); }); return; }
    w.classList.add('live');
    function upd(){ wait = false; var a = w.getBoundingClientRect(), y = innerHeight * .72 - a.top, end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      line.style.transform = 'scaleY(' + (end ? 1 : Math.min(1, Math.max(0, y / a.height))) + ')';
      st.forEach(function(s){ var d = s.querySelector('.trk-dot').getBoundingClientRect(); s.classList.toggle('in', end || d.top - a.top <= y); }); }
    addEventListener('scroll', function(){ if (!wait) { wait = true; requestAnimationFrame(upd); } }, {passive:true}); addEventListener('resize', upd); addEventListener('load', upd); upd();
  });

  // Book Now: an order form over the page, five fields (Коррекции №8). Without scripts the button still opens the request page.
  var ORD = RU ? {h:'Заказать тур', n:'Ваше имя', c:'WhatsApp, телефон или почта', cp:'+7… или name@mail.com', p:'Путешественники', d:'Дата начала', f:'Даты гибкие', w:'Пожелания', wp:'Отели, темп, что хочется увидеть', o:'необязательно', b:'Отправить заявку', hint:'Без оплаты сейчас. Ответим в течение 24 часов.', dl:['Длительность','Маршрут','Цена'], x:'Закрыть', less:'Меньше', more:'Больше', dn:'Заявка открылась в WhatsApp', dt:'Нажмите там «Отправить» — и мы ответим в течение 24 часов.', dm:'Нет WhatsApp?', dl2:'Отправьте по почте', t:'Заявка на тур с сайта 5-Stans', when:{'Best time':'Лучшее время','Season':'Сезон','Available':'Доступен'}}
    : {h:'Book this journey', n:'Your name', c:'WhatsApp, phone or email', cp:'+44… or name@mail.com', p:'Travellers', d:'Start date', f:'My dates are flexible', w:'Wishes', wp:'Hotels, pace, places you want to see', o:'optional', b:'Send request', hint:'No payment now. We reply within 24 hours.', dl:['Duration','Route','Price'], x:'Close', less:'Fewer', more:'More', dn:'Your request has opened in WhatsApp', dt:'Press Send there and we will reply within 24 hours.', dm:'No WhatsApp?', dl2:'Send it by email', t:'Tour request from the 5-Stans website', when:{}};
  var dlg;
  function order(id){ var t = T[id], O = ORD; if (dlg) dlg.remove(); dlg = document.createElement('dialog'); dlg.className = 'ord'; dlg.setAttribute('aria-labelledby', 'ord-t');
    dlg.innerHTML = '<button type="button" class="ord-x" aria-label="'+O.x+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg></button>'
      + '<div class="ord-l" style="background-image:url('+t.i.replace('-s.jpg','-c.jpg')+')"><h2 id="ord-t">'+e(t.t)+'</h2><dl><dt>'+O.dl[0]+'</dt><dd>'+e(t.n)+'</dd><dt>'+O.dl[1]+'</dt><dd>'+e(route(t))+'</dd><dt>'+(O.when[t.sl]||t.sl)+'</dt><dd>'+e(t.s)+'</dd></dl><span class="pr">'+e(t.p)+'</span></div>'
      + '<form class="ord-r"><h3>'+O.h+'</h3><label>'+O.n+'<input type="text" name="n" required autocomplete="name"></label><label>'+O.c+'<input type="text" name="c" required minlength="5" placeholder="'+O.cp+'"></label>'
      + '<div class="of2"><label>'+O.p+'<span class="pax"><button type="button" data-s="-1" aria-label="'+O.less+'">−</button><output>2</output><button type="button" data-s="1" aria-label="'+O.more+'">+</button></span></label><label>'+O.d+'<input type="date" name="d"></label></div>'
      + '<label class="flex"><input type="checkbox" name="f">'+O.f+'</label><label>'+O.w+' <textarea name="w" placeholder="'+O.wp+'"></textarea></label><button class="btn btn-book">'+O.b+'</button><p class="hint">'+O.hint+'</p></form>'
      + '<div class="ord-r done" hidden><h3>'+O.dn+'</h3><p>'+O.dt+'</p><p>'+O.dm+' <a data-mail href="#">'+O.dl2+'</a>.</p></div>';
    document.body.appendChild(dlg);
    var f = dlg.querySelector('form'), out = dlg.querySelector('output'), d = new Date(); d.setDate(d.getDate() + 1); f.d.min = d.toISOString().slice(0,10);
    dlg.addEventListener('click', function(ev){ if (ev.target === dlg || ev.target.closest('.ord-x')) { dlg.close(); return; } var b = ev.target.closest('[data-s]'); if (b) { ev.preventDefault(); out.textContent = Math.min(20, Math.max(1, +out.textContent + +b.dataset.s)); } });
    dlg.addEventListener('close', function(){ document.documentElement.style.overflow = ''; });
    f.addEventListener('submit', function(ev){ ev.preventDefault(); var L = [O.t, t.t + ' (' + t.n + ')', O.n + ': ' + f.n.value.trim(), O.c + ': ' + f.c.value.trim(), O.p + ': ' + out.textContent];
      if (f.d.value || f.f.checked) L.push(O.d + ': ' + [f.d.value.split('-').reverse().join('.'), f.f.checked ? O.f.toLowerCase() : ''].filter(Boolean).join(', '));
      if (f.w.value.trim()) L.push(O.w + ': ' + f.w.value.trim());
      dlg.querySelector('[data-mail]').href = 'mailto:5.stans.pro@gmail.com?subject=' + encodeURIComponent(L[0] + ' — ' + t.t) + '&body=' + encodeURIComponent(L.join('\r\n'));
      window.open('https://wa.me/77471110727?text=' + encodeURIComponent(L.join('\n')), '_blank', 'noopener');
      f.hidden = true; dlg.querySelector('.done').hidden = false; });
    document.documentElement.style.overflow = 'hidden'; dlg.showModal(); if (mobile()) dlg.querySelector('.ord-x').focus(); else f.n.focus(); }
  document.addEventListener('click', function(ev){ var a = ev.target.closest('a[data-book],a[data-book-url]'), id = a && (a.dataset.book || Object.keys(T).filter(function(k){ return T[k].u === a.dataset.bookUrl; })[0]); if (!a || !T[id] || !window.HTMLDialogElement || ev.metaKey || ev.ctrlKey) return; ev.preventDefault(); order(id); });

  // Contact Us: a small window with every way to reach us (Коррекции №9)
  var CT = RU ? {h:'Связаться с нами', p:'Ответим в течение 24 часов', wa:'Написать в WhatsApp', tel:'Позвонить', m:'Написать на почту', t:'На связи 24/7', ad:'Бизнес-центр «Станица», Алматы'} : {h:'Contact us', p:'We reply within 24 hours', wa:'Message on WhatsApp', tel:'Call us', m:'Send an email', t:'Available 24/7', ad:'Stanitsa Business Centre, Almaty'}, ctd;
  function I(d){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'; }
  function contact(){ if (!ctd) { var map = document.querySelector('.site-footer a[href*="google.com/maps"]'); ctd = document.createElement('dialog'); ctd.className = 'ctc'; ctd.setAttribute('aria-labelledby', 'ctc-t');
      ctd.innerHTML = '<button type="button" class="ord-x" aria-label="'+ORD.x+'">'+I('<path d="M5 5l14 14M19 5 5 19"/>')+'</button><h2 id="ctc-t">'+CT.h+'</h2><p>'+CT.p+'</p>'
        + '<a class="ct-row main" href="https://wa.me/77471110727" target="_blank" rel="noopener">'+I('<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z"/>')+'<span><b>'+CT.wa+'</b><small>+7 747 111 07 27</small></span></a>'
        + '<a class="ct-row" href="mailto:5.stans.pro@gmail.com">'+I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')+'<span><b>'+CT.m+'</b><small>5.stans.pro@gmail.com</small></span></a>'
        + '<a class="ct-row" href="tel:+77471110727">'+I('<path d="M6 3h3l2 5-2.500 1.500a12 12 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>')+'<span><b>'+CT.tel+'</b><small>'+CT.t+'</small></span></a>'
        + '<a class="ct-row" target="_blank" rel="noopener" href="'+(map ? map.href.replace(/"/g, '') : 'about.html#contact')+'">'+I('<path d="M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>')+'<span><b>'+CT.ad+'</b></span></a>';
      document.body.appendChild(ctd); ctd.addEventListener('click', function(ev){ if (ev.target === ctd || ev.target.closest('.ord-x')) ctd.close(); }); }
    ctd.showModal(); }
  document.addEventListener('click', function(ev){ var a = ev.target.closest('a[href$="#contact"]'); if (!a || ctd && ctd.contains(a) || !window.HTMLDialogElement || ev.metaKey || ev.ctrlKey) return; ev.preventDefault(); ev.stopPropagation(); contact(); }, true);

  // phone: the price and Book Now stay at the bottom of the screen once the first screen is gone
  var mb = document.querySelector('.mbar'), cta = document.querySelector('.th-cta'), qt = document.getElementById('quote');
  if (mb && cta) { var mw = false, bar2 = function(){ mw = false; mb.classList.toggle('on', cta.getBoundingClientRect().bottom < 0 && !(qt && qt.getBoundingClientRect().top < innerHeight - 60)); };
    addEventListener('scroll', function(){ if (!mw) { mw = true; requestAnimationFrame(bar2); } }, {passive:true}); bar2(); }

  // quote prefill: design-your-journey.html?tour=...
  var q = new URLSearchParams(location.search).get('tour'), req = document.getElementById('d-req');
  if (q && req && !req.value) { req.value = (RU ? 'Интересует маршрут: ' : 'I am interested in: ') + q + '\n'; }
})();
