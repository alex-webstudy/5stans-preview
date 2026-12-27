// 5-Stans — interactive route map for a tour page: whole route → day by day. 23.12.2026
(function(){
  var M = window.ROUTEMAP, box = document.querySelector('.rmap'); if (!M || !box) return;
  var cv = box.querySelector('canvas'), cx = cv.getContext('2d'), stage = box.querySelector('.rm-stage'), layer = box.querySelector('.rm-pins'), panel = box.querySelector('.rm-panel');
  var N = M.days.length, one = N === 1, rail = document.querySelector('.rail'), own = !document.querySelector('.rail .stop[data-day]'), links = [].slice.call(document.querySelectorAll('.rail .stop')), counter = document.querySelector('.rail .counter'), base = counter ? counter.textContent : '';
  // Kazakhstan tours: the same bar moves the map while the map is on the screen, and the day texts when it is not
  var days = own ? links : []; if (own) links = [];
  function onMap(){ return box.getBoundingClientRect().bottom > rail.getBoundingClientRect().bottom + 220; }
  function mark(i){ if (own && !one && onMap()) days.forEach(function(a, j){ a.setAttribute('aria-current', String(j===i)); a.classList.toggle('seen', j<=i); }); }
  days.forEach(function(a, i){ if (!one) a.addEventListener('click', function(ev){ if (!onMap()) return; ev.preventDefault(); ev.stopImmediatePropagation(); touched = true; go(i); bring(); }, true); });
  var name = box.dataset.name || '12 days · Almaty → Bishkek', LIM = M.lim || [0, 0, M.w, M.h], CITY = M.cities || ['almaty','bishkek','karakol','naryn'].map(function(k){ return [M.P[k].n, M.P[k].x, M.P[k].y]; });
  var WORDS = M.words || [['KAZAKHSTAN',1500,760,95],['KYRGYZSTAN',3080,3150,95]], LAKE = !M.words || !M.bi || M.bi.indexOf('nts12') > 0;
  function dn(i){ return M.days[i].i || 'd' + (i+1); }
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, day = -1, act = 0, W = 0, H = 0, dpr = 1, phone = false;
  var view = null, from = null, to = null, t0 = 0, DUR = 1500, focus = 0, f0 = 0, draw = 1, d0 = 0, raf = 0, auto = 0, pins = [], imgs = {}, touched = false;
  function e(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
  function im(n){ if (!imgs[n]) { var i = imgs[n] = new Image(); i.onload = function(){ i.ok = performance.now(); kick(); }; i.src = M.dir + n + '.webp'; } return imgs[n]; }
  M.days.forEach(function(d){ d.len = 0; d.g.forEach(function(s){ var p = s[1], l = 0; for (var i = 2; i < p.length; i += 2) l += Math.hypot(p[i]-p[i-2], p[i+1]-p[i-1]); s.l = l; d.len += l; }); });

  // camera: fits the route into the free part of the stage
  function fit(i){ var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
    (i < 0 ? M.days : [M.days[i]]).forEach(function(d){ d.s.forEach(function(k){ g(M.P[k].x, M.P[k].y); }); d.g.forEach(function(s){ for (var j=0;j<s[1].length;j+=2) g(s[1][j], s[1][j+1]); }); });
    function g(x,y){ x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y); }
    var L = phone ? 34 : 370, R = phone ? 34 : 90, T = phone ? 46 : 70, B = phone ? 50 : 70;
    var s = Math.min((W-L-R)/Math.max(x1-x0, 40), (H-T-B)/Math.max(y1-y0, 30)), min = Math.max(W/(LIM[2]-LIM[0]), H/(LIM[3]-LIM[1])); s = i < 0 ? s : Math.min(Math.max(s, min), 9);
    var v = {s:s, x:(x0+x1)/2 - ((L+(W-L-R)/2) - W/2)/s, y:(y0+y1)/2 - ((T+(H-T-B)/2) - H/2)/s};
    if (i < 0) return v; v.x = Math.max(LIM[0] + W/2/s, Math.min(LIM[2] - W/2/s, v.x)); v.y = Math.max(LIM[1] + H/2/s, Math.min(LIM[3] - H/2/s, v.y)); return v; }
  function sx(x, v){ return (x - v.x)*v.s + W/2; } function sy(y, v){ return (y - v.y)*v.s + H/2; }

  // pins never cover each other: try places around the point, keep the closest free one
  function layout(){ var v = to, list = [], out = [], used = [];
    if (day < 0) M.days.forEach(function(d, i){ var g = d.g.filter(function(s){ return !s[0]; }); if (own && !g.length) g = d.g; var s = own ? (g.slice().sort(function(a,b){ return b[1].length - a[1].length; })[0] || [0,[M.P[d.s[0]].x, M.P[d.s[0]].y]])[1] : g[Math.floor(g.length/2)][1], j = Math.floor(s.length/4)*2; if (own && d.s.length > 1 && d.g.some(function(q){ return q[0] && q[1].length > 60; })) { s = d.g.filter(function(q){ return q[0] && q[1].length > 60; })[0][1]; j = Math.floor(s.length/4)*2; } list.push({x:s[j], y:s[j+1], n:i+1, day:i, label:'', r:phone?12:15}); });
    if (day < 0) CITY.forEach(function(k){ list.push({x:k[1], y:k[2], n:'', city:1, label:k[0], r:4}); });
    else M.days[day].s.forEach(function(k, i){ var p = M.P[k]; list.push({x:p.x, y:p.y, n:i+1, k:k, i:i, label:p.n, img:p.p, r:p.p ? (phone?21:30) : (phone?13:16)}); });
    list.forEach(function(o){ o.ax = sx(o.x, v); o.ay = sy(o.y, v); used.push([o.ax-5, o.ay-5, o.ax+5, o.ay+5, 'a']); });
    (LAKE ? [[2660,2310,50,14]] : []).concat(day < 0 ? WORDS.map(function(w){ return [w[1], w[2]-10, w[3], 12]; }) : []).forEach(function(w){ var q = phone ? .75 : 1, x = sx(w[0], v), y = sy(w[1], v); used.push([x-w[2]*q, y-w[3], x+w[2]*q, y+w[3], 'a']); });
    var tm = document.createElement('canvas').getContext('2d'); tm.font = (phone ? '600 12.5px ' : '600 14.5px ') + getComputedStyle(document.body).fontFamily;
    function hit(a){ var s = 0; used.forEach(function(b){ var w = Math.min(a[2],b[2]) - Math.max(a[0],b[0]), h = Math.min(a[3],b[3]) - Math.max(a[1],b[1]); if (w > 0 && h > 0) s += (b[4]==='a' ? 120 : 900) + w*h; });
      var L = phone ? 4 : (day < 0 ? 4 : 336), o = Math.max(0, L - a[0]) + Math.max(0, a[2] - W + 6) + Math.max(0, 6 - a[1]) + Math.max(0, a[3] - H + (phone ? 6 : 26)); return s + o*60; }
    list.forEach(function(o){ var lw = o.label ? Math.min(tm.measureText(o.label).width + 18, phone ? 128 : 190) : 0, lines = o.label && tm.measureText(o.label).width + 18 > lw + 1 ? 2 : 1, lh = (phone ? 17 : 20)*lines + 6, best = null, r = o.r;
      [0,1,1.7,2.4,3.2,4.2].forEach(function(q){ for (var a = 0; a < (q ? 16 : 1); a++) { var rr = q ? q*(r+12) : 0, x = o.ax + Math.cos(a*Math.PI/8)*rr, y = o.ay + Math.sin(a*Math.PI/8)*rr;
        (lw ? ['r','l','b','t'] : ['']).forEach(function(sd, si){ var c = [[x-r-2, y-r-2, x+r+2, y+r+2]];
          if (sd==='r') c.push([x+r+3, y-lh/2, x+r+5+lw, y+lh/2]); if (sd==='l') c.push([x-r-5-lw, y-lh/2, x-r-3, y+lh/2]);
          if (sd==='b') c.push([x-lw/2, y+r+3, x+lw/2, y+r+5+lh]); if (sd==='t') c.push([x-lw/2, y-r-5-lh, x+lw/2, y-r-3]);
          var s = rr*1.1 + si*4; c.forEach(function(z){ s += hit(z); }); if (!q) s -= 240; if (!best || s < best.s) best = {s:s, x:x, y:y, sd:sd, c:c}; }); } });
      if (o.city) best.x = o.ax, best.y = o.ay;
      best.c.forEach(function(z){ used.push(z); }); o.dx = best.x - o.ax; o.dy = best.y - o.ay; o.sd = best.sd; o.lw = lw; out.push(o); });
    layer.innerHTML = ''; pins = out;
    out.forEach(function(o, i){ var b = document.createElement(o.city ? 'span' : 'button'); b.className = 'rm-pin' + (o.img ? ' ph' : '') + (o.city ? ' city' : '') + (day < 0 ? ' ov' : '') + ' s-' + (o.sd || 'n');
      if (!o.city) { b.type = 'button'; b.setAttribute('aria-label', o.day != null ? 'Day ' + o.n : o.label); }
      b.style.setProperty('--r', o.r + 'px'); b.innerHTML = '<i>' + (o.img ? '<img alt="" src="img/' + o.img + '">' : '') + '<em>' + o.n + '</em></i>' + (o.label ? '<b style="max-width:' + Math.ceil(o.lw) + 'px">' + e(o.label) + '</b>' : '');
      if (o.day != null) b.onclick = function(){ touched = true; go(o.day); }; else if (!o.city) b.onclick = function(){ stop(); show(o.i); };
      o.el = b; layer.appendChild(b); }); }

  function pathDay(d, v, part){ var left = d.len*part;
    d.g.forEach(function(s){ if (left <= 0) return; var p = s[1], l = 0; cx.beginPath(); cx.moveTo(sx(p[0],v), sy(p[1],v));
      for (var i = 2; i < p.length; i += 2) { var q = Math.hypot(p[i]-p[i-2], p[i+1]-p[i-1]); if (l + q > left) { var k = (left-l)/q; cx.lineTo(sx(p[i-2]+(p[i]-p[i-2])*k,v), sy(p[i-1]+(p[i+1]-p[i-1])*k,v)); l = left; break; } l += q; cx.lineTo(sx(p[i],v), sy(p[i+1],v)); }
      cx.setLineDash(s[0] ? [2, 8] : []); cx.stroke(); left -= s.l; }); cx.setLineDash([]); }
  // where the relief picture ends inside the stage, it melts into the paper instead of a hard edge
  function melt(){ var F = Math.min(200, W*.16), b = M.base, P = '246,240,228';
    [[sx(b[0],view),1,0,W],[sx(b[2],view),-1,0,W],[sy(b[1],view),1,1,H],[sy(b[3],view),-1,1,H]].forEach(function(q){ var a = q[0], d = q[1]; if (d > 0 ? a <= 0 : a >= q[3]) return;
      var g = q[2] ? cx.createLinearGradient(0,a,0,a+d*F) : cx.createLinearGradient(a,0,a+d*F,0); g.addColorStop(0,'rgba('+P+',1)'); g.addColorStop(1,'rgba('+P+',0)'); cx.fillStyle = g;
      var u = d > 0 ? 0 : a-F, w = d > 0 ? a+F : q[3]-u; if (q[2]) cx.fillRect(0,u,W,w); else cx.fillRect(u,0,w,H); }); }
  function put(i, r, a){ if (!i || !i.ok || a <= 0) return; cx.globalAlpha = a; cx.drawImage(i, sx(r[0],view), sy(r[1],view), (r[2]-r[0])*view.s, (r[3]-r[1])*view.s); cx.globalAlpha = 1; }
  function word(s, x, y, sp, a, f){ cx.globalAlpha = a; cx.font = f; if ('letterSpacing' in cx) cx.letterSpacing = sp; cx.fillText(s, sx(x,view), sy(y,view)); cx.globalAlpha = 1; if ('letterSpacing' in cx) cx.letterSpacing = '0px'; }
  function frame(now){ raf = 0; var more = false;
    if (from) { var t = Math.min(1, (now-t0)/DUR), k = t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2; view = {s:Math.exp(Math.log(from.s)+(Math.log(to.s)-Math.log(from.s))*k)}; var u = Math.abs(to.s-from.s) > .02 ? (1/from.s-1/view.s)/(1/from.s-1/to.s) : k; view.x = from.x+(to.x-from.x)*u; view.y = from.y+(to.y-from.y)*u;
      focus = f0 + ((day<0?0:1)-f0)*k; if (t < 1) more = true; else { from = null; view = to; d0 = now; layer.classList.add('on'); } }
    draw = from ? 0 : still ? 1 : Math.min(1, (now-d0)/(day<0 ? 1800 : 1100 + M.days[day].s.length*320)); if (draw < 1) more = true;
    cx.setTransform(dpr,0,0,dpr,0,0); cx.fillStyle = '#F6F0E4'; cx.fillRect(0,0,W,H);
    put(im(M.bi || 'base'), M.base, .34 + .66*focus);
    if (day >= 0) { var d = im(dn(day)); if (d.ok) { var a = Math.min(1,(now-d.ok)/500); if (a < 1) more = true; put(d, M.days[day].r, a*focus); } }
    cx.lineJoin = cx.lineCap = 'round'; cx.strokeStyle = 'rgba(122,75,40,.55)'; cx.lineWidth = 1.1; cx.setLineDash([]);
    M.B.forEach(function(b){ cx.beginPath(); for (var i=0;i<b.length;i+=2) cx[i?'lineTo':'moveTo'](sx(b[i],view), sy(b[i+1],view)); cx.stroke(); });
    melt();
    var ff = getComputedStyle(document.body).fontFamily, z = phone ? .72 : 1; cx.textAlign = 'center'; cx.fillStyle = '#7A4B28';
    WORDS.forEach(function(w, i){ word(w[0], w[1], w[2], 7*z+'px', .5*(i || own ? 1-focus : 1), '600 '+15*z+'px '+ff); });
    cx.fillStyle = '#EAF3F2'; if (LAKE) word('Issyk-Kul', 2660, 2325, '1px', .95, 'italic '+17*z+'px '+ff);
    // route: every day as a thin line, the chosen one in full
    M.days.forEach(function(d, i){ if (i === day) return; cx.strokeStyle = day < 0 ? '#B98A4E' : 'rgba(122,75,40,.34)'; cx.lineWidth = day < 0 ? 2.6 : 1.4; pathDay(d, view, day < 0 && !from ? Math.max(0, Math.min(1, draw*N - i)) : 1); });
    if (day >= 0) { var D = M.days[day]; cx.strokeStyle = 'rgba(255,250,240,.95)'; cx.lineWidth = phone ? 6 : 7; pathDay(D, view, draw); cx.strokeStyle = '#A13E21'; cx.lineWidth = phone ? 3 : 3.6; pathDay(D, view, draw); }
    pins.forEach(function(o, i){ if (from) return; var x = sx(o.x,view), y = sy(o.y,view), n = pins.length, on = draw >= (day < 0 ? .08 : Math.min(.92, i/Math.max(1,n-1)*.92));
      if (on && Math.hypot(o.dx,o.dy) > 3 && !o.city) { cx.strokeStyle = 'rgba(60,42,24,.7)'; cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(x,y); cx.lineTo(x+o.dx, y+o.dy); cx.stroke(); }
      if (on) { cx.beginPath(); cx.arc(x,y,day<0?3:4.5,0,7); cx.fillStyle = '#FFFCF7'; cx.fill(); cx.strokeStyle = '#A13E21'; cx.lineWidth = 2; cx.stroke(); }
      o.el.style.transform = 'translate(' + (x+o.dx) + 'px,' + (y+o.dy) + 'px)'; o.el.classList.toggle('in', on); });
    if (more) kick(); }
  function kick(){ if (!raf) raf = requestAnimationFrame(frame); }

  function show(i){ act = i; var ks = M.days[day].s, k = ks[i], p = M.P[k];
    pins.forEach(function(o){ o.el.classList.toggle('act', o.i === i); });
    panel.querySelectorAll('.rm-list button').forEach(function(b, j){ b.classList.toggle('on', j===i); b.setAttribute('aria-current', String(j===i)); });
    panel.querySelector('.rm-card').innerHTML = (p.p ? '<img alt="' + e(p.n) + '" src="img/' + p.p + '">' : '') + '<div><b>' + e(p.n) + '</b><p>' + e(p.t) + '</p></div>'; }
  function stop(){ clearInterval(auto); auto = 0; touched = true; }
  function play(){ clearInterval(auto); if (still) return; var n = M.days[day].s.length, c = 0; auto = setInterval(function(){ if (++c >= n) { clearInterval(auto); show(0); return; } show(c); }, 4200); }
  function side(){ if (day < 0) { panel.innerHTML = '<span class="dtag">' + e(name) + '</span><h3>The whole route</h3>' + '<p class="rm-hint">Choose a day above or a number on the map to come closer.</p>'; return; }
    panel.innerHTML = '<div class="rm-top"><span class="dtag">' + (one ? e(name) : 'Day ' + (day+1)) + '</span>' + (one ? '' : '<button type="button" class="rm-all">Whole route</button>') + '</div>' + '<ol class="rm-list">' + M.days[day].s.map(function(k, i){ return '<li><button type="button"><i>' + (i+1) + '</i>' + e(M.P[k].n) + '</button></li>'; }).join('') + '</ol><div class="rm-card" aria-live="polite"></div>'
      + (one ? '' : (own ? '<a class="rm-read" href="#day-' + (day+1) + '">Read about day ' + (day+1) + '</a>' : '') + '<div class="rm-nav"><button type="button" class="rm-prev"' + (day ? '' : ' disabled') + '>← Day ' + (day || 1) + '</button><button type="button" class="rm-next"' + (day < N-1 ? '' : ' disabled') + '>Day ' + Math.min(N, day+2) + ' →</button></div>');
    panel.querySelectorAll('.rm-list button').forEach(function(b, i){ b.onclick = function(){ stop(); show(i); }; });
    if (one) return; var rd = panel.querySelector('.rm-read'); if (rd) rd.onclick = function(ev){ ev.preventDefault(); stop(); var d = document.getElementById('day-' + (day+1)), h = document.querySelector('.site-header').getBoundingClientRect().height + rail.getBoundingClientRect().height; scrollTo({top: d.getBoundingClientRect().top + scrollY - h - 24, behavior: still ? 'auto' : 'smooth'}); };
    panel.querySelector('.rm-all').onclick = function(){ touched = true; go(-1); }; panel.querySelector('.rm-prev').onclick = function(){ touched = true; go(day-1); }; panel.querySelector('.rm-next').onclick = function(){ touched = true; go(day+1); }; }
  function go(i, now){ clearInterval(auto); day = i; act = 0; from = view; to = fit(i); f0 = focus; t0 = performance.now(); if (!from || now || still) { from = null; view = to; focus = i < 0 ? 0 : 1; d0 = t0; } layer.classList.toggle('on', !from);
    if (i >= 0) { im(dn(i)); if (i < N-1) setTimeout(function(){ im(dn(i+1)); }, 1800); }
    side(); layout(); if (i >= 0) { show(0); play(); } box.dataset.day = i + 1; mark(i);
    links.forEach(function(a, j){ a.setAttribute('aria-current', String(j===i)); a.classList.toggle('seen', j<=i); }); if (!own) { counter.textContent = i < 0 ? base : 'Day ' + (i+1) + ' of ' + N; var st = rail.querySelector('.stops'), a = links[Math.max(i,0)]; st.scrollTo({left:a.offsetLeft - st.clientWidth/2 + a.offsetWidth/2, behavior: still ? 'auto' : 'smooth'}); } kick(); }
  function size(){ var w = stage.clientWidth, h = stage.clientHeight; if (w === W && h === H) return; W = w; H = h; phone = matchMedia('(max-width:808px)').matches; dpr = Math.min(2, devicePixelRatio || 1); cv.width = W*dpr; cv.height = H*dpr; view = null; var a = act; go(day, true); if (day >= 0) show(a); }
  function bring(){ var h = document.querySelector('.site-header').getBoundingClientRect().height + rail.getBoundingClientRect().height, r = box.getBoundingClientRect(); if (r.top < h - 4 || r.top > h + 90) scrollTo({top: r.top + scrollY - h - (phone ? 0 : 14), behavior: still ? 'auto' : 'smooth'}); }
  links.forEach(function(a, i){ a.addEventListener('click', function(ev){ ev.preventDefault(); touched = true; go(i); bring(); }); });
  if (one) day = 0;
  addEventListener('resize', size); size();
  // first look: the whole route, then the camera goes down to day 1
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function(es){ if (!es[0].isIntersecting) return; io.disconnect(); if (touched) return; if (one) { go(0, true); return; } go(-1, true); setTimeout(function(){ if (!touched) go(0); }, 3200); }, {threshold:.45}); io.observe(stage); }
})();
