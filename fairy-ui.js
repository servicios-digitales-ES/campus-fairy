/* =========================================================
   Campus Fairy 2.0 · capa de interfaz (encabezado, menú, barra inferior,
   Mi ruta, Biblioteca, Guía Fairy Bot y Fairy Soporte Bot).
   No toca el login ni los scripts de cada página.
   Para cambiar textos o agregar páginas edita los bloques de abajo:
   WHATSAPP, BIBLIOTECA, RUTA, MENU y BOTS.
   ========================================================= */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var KEEP = ['fairyVisited', 'fairyFz', 'fairyZone', 'fairyLast'];

  /* El campus borra todo el localStorage al cerrar sesión o vencer las 3 horas.
     Aquí se conservan solo las preferencias y el avance de Mi ruta. */
  var _clear = Storage.prototype.clear;
  Storage.prototype.clear = function () {
    if (this !== window.localStorage) return _clear.call(this);
    var keep = {}, self = this;
    KEEP.forEach(function (k) { keep[k] = self.getItem(k); });
    _clear.call(this);
    KEEP.forEach(function (k) { if (keep[k] != null) self.setItem(k, keep[k]); });
  };

  /* ---------- DATOS EDITABLES ---------- */
  var WHATSAPP = '50370482075';
  var wa = function (txt) { return 'https://wa.me/' + WHATSAPP + (txt ? '?text=' + encodeURIComponent(txt) : ''); };

  // [archivo, título, descripción, categoría, ícono Font Awesome]
  var BIBLIOTECA = [
    ['nuevo-empieza.html', 'Empieza aquí', 'Lo básico para arrancar en SALSA', 'SALSA', 'fa-flag'],
    ['navegacion-salsa.html', 'Navegación SALSA', 'Dónde está cada cosa en la app', 'SALSA', 'fa-map'],
    ['perfil-salsa.html', 'Perfil SALSA', 'Deja tu perfil listo', 'SALSA', 'fa-user'],
    ['centro-streamer.html', 'Centro Streamer', 'Guía de funciones principales', 'SALSA', 'fa-chart-line'],
    ['monedas.html', 'Monedas', 'Cómo funcionan las monedas', 'SALSA', 'fa-coins'],
    ['match-salsa.html', 'Match y Bono Match', 'Cómo funciona el match', 'SALSA', 'fa-heart'],
    ['lives-salsa.html', 'Zona Live', 'Transmisiones en vivo', 'SALSA', 'fa-video'],
    ['videollamadas-salsa.html', 'Videollamadas', 'Cómo manejarlas', 'SALSA', 'fa-phone'],
    ['herramientas-salsa.html', 'Herramientas', 'Para sacarle provecho a la app', 'SALSA', 'fa-toolbox'],
    ['pagos-salsa.html', 'Pagos', 'Métodos de pago', 'Pagos', 'fa-coins'],
    ['cuenta-bancaria.html', 'Pago bancario', 'Registra dónde recibes tu dinero', 'Pagos', 'fa-building-columns'],
    ['binance-streamer.html', 'Guía Binance', 'Recibe tus pagos con Binance', 'Pagos', 'fa-bitcoin-sign'],
    ['vincular-binance.html', 'Vinculación Binance', 'Conecta tu cuenta para recibir', 'Pagos', 'fa-link'],
    ['divisas-binance.html', 'Divisas Binance', 'Cambio de divisas', 'Pagos', 'fa-money-bill-transfer'],
    ['pago-agencia.html', 'Pago a la agencia', 'Cómo se paga a la agencia', 'Pagos', 'fa-hand-holding-dollar'],
    ['reportes-salsa.html', 'Reporte diario', 'Qué enviar cada día', 'Reportes', 'fa-chart-column'],
    ['advertencias-salsa.html', 'Advertencias de SALSA', 'Qué evitar para cuidar tu cuenta', 'Reglas', 'fa-triangle-exclamation'],
    ['reglas-salsa.html', 'Reglas SALSA', 'Lo que debes cumplir', 'Reglas', 'fa-shield-halved'],
    ['reglamento-interno.html', 'Reglamento interno', 'Lo que se espera de ti', 'Reglas', 'fa-file-contract'],
    ['estrategia-salsa.html', 'Estrategia SALSA', 'Crece dentro de la app', 'Estrategia', 'fa-chart-line'],
    ['capacitaciones-salsa.html', 'Capacitaciones SALSA', 'Grabadas y en vivo', 'Estrategia', 'fa-graduation-cap'],
    ['tips-fairy.html', 'Tips Fairy', 'Consejos rápidos', 'Estrategia', 'fa-lightbulb'],
    ['noticias.html', 'Noticias', 'Lo último de la agencia', 'Noticias', 'fa-newspaper']
  ];
  var CATS = ['Todo', 'SALSA', 'Pagos', 'Reportes', 'Reglas', 'Estrategia', 'Noticias'];

  // Mi ruta: orden de las lecciones (archivos de BIBLIOTECA)
  var RUTA = {
    tec: ['nuevo-empieza.html', 'navegacion-salsa.html', 'perfil-salsa.html', 'centro-streamer.html', 'monedas.html', 'match-salsa.html', 'lives-salsa.html', 'videollamadas-salsa.html', 'cuenta-bancaria.html', 'vincular-binance.html'],
    est: ['estrategia-salsa.html', 'capacitaciones-salsa.html', 'tips-fairy.html', 'reportes-salsa.html', 'advertencias-salsa.html', 'reglas-salsa.html', 'reglamento-interno.html']
  };

  var MENU = [
    ['Inicio', 'fa-house', [['Zona Streamer', 'zona-streamer.html'], ['Mi ruta', 'mi-ruta.html'], ['Biblioteca', 'biblioteca.html'], ['Ayuda', 'ayuda.html'], ['Fairy Academy', 'fairy-academy.html'], ['SALSA', 'salsa.html'], ['Reportes', 'reportes-salsa.html'], ['Binance', 'binance-streamer.html'], ['Noticias', 'noticias.html'], ['Reglamento', 'reglamento-interno.html']]],
    ['Fairy Academy', 'fa-graduation-cap', [['Capacitaciones', 'capacitaciones.html'], ['Tutoriales', 'tutoriales.html'], ['Tips Fairy', 'tips-fairy.html']]],
    ['SALSA', 'S', [['Capacitaciones', 'capacitaciones-salsa.html'], ['Tutoriales', 'tutoriales-salsa.html'], ['Reglas SALSA', 'reglas-salsa.html'], ['Herramientas', 'herramientas-salsa.html']]]
  ];

  var ZONAS = [['México', 'America/Mexico_City'], ['El Salvador', 'America/El_Salvador'], ['Guatemala', 'America/Guatemala'], ['Costa Rica', 'America/Costa_Rica'], ['Panamá', 'America/Panama'], ['Perú', 'America/Lima'], ['Ecuador', 'America/Guayaquil'], ['Venezuela', 'America/Caracas'], ['Argentina', 'America/Argentina/Buenos_Aires'], ['Chile', 'America/Santiago'], ['España', 'Europe/Madrid']];

  // Capturas reales de SALSA para los mini tutoriales de los bots.
  // z = [izquierda %, arriba %, ancho %, alto %] de la zona que debe tocar.
  var FLOWS = {
    encuentrame: { fuente: 'Centro Streamer · Modo Encuéntrame', fin: 'Abrir el Centro Streamer', href: 'centro-streamer.html', pasos: [
      ['Baja hasta Modo Encuéntrame y activa el interruptor para quedar Disponible.', 'img/salsa-encuentrame-1.jpg', [1, 85, 98, 8.6]],
      ['Toca Entiendo. Mientras más monedas tengas en 24 horas, más popular serás.', 'img/salsa-encuentrame-2.jpg', [14.5, 73.8, 70.6, 5.2]]] },
    transferencia: { fuente: 'Centro Streamer · Transferencia de Dinero', fin: 'Abrir la guía de pagos', href: 'pagos-salsa.html', pasos: [
      ['En el Centro Streamer, toca Transferencia de Dinero.', 'img/salsa-transferencia-1.jpg', [1, 78, 98, 10.3]]] }
  };

  /* ---------- utilidades ---------- */
  var file = (location.pathname.split('/').pop() || 'zona-streamer.html');
  var mc = $('#mainContent');
  var read = function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  var write = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var byFile = function (f) { for (var i = 0; i < BIBLIOTECA.length; i++) if (BIBLIOTECA[i][0] === f) return BIBLIOTECA[i]; return null; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ico = function (name, size) {
    var P = {
      menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
      home: '<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
      ruta: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 000-7H9a3.5 3.5 0 010-7h6.5"/>',
      lib: '<path d="M4 4h5v16H4zM11 4h5v16h-5zM18 5l3 .8-3.8 14.6-3-.8z"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 113.6 2.4c-.8.4-1.1.9-1.1 1.8M12 17h.01"/>',
      send: '<path d="M3 20l18-8L3 4v6l11 2-11 2z" fill="currentColor"/>',
      acad: '<path d="M12 3L1 9l11 6 9-4.9V17h2V9zM5 13.2V17c0 1.7 3.1 3 7 3s7-1.3 7-3v-3.8l-7 3.8z" fill="currentColor" stroke="none"/>',
      head: '<path d="M4 14v-2a8 8 0 0116 0v2M4 14h3v5H5a1 1 0 01-1-1zm16 0h-3v5h2a1 1 0 001-1zM17 19c0 1.5-2 2-5 2"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
      chev: '<path d="M9 6l6 6-6 6"/>',
      wa: '<path d="M3 21l1.6-4.6A9 9 0 1112 21a9 9 0 01-4.4-1.2z"/>',
      out: '<path d="M9 4H5v16h4M14 8l4 4-4 4M18 12H9"/>'
    };
    return '<svg width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[name] + '</svg>';
  };
  var toastEl;
  var toast = function (t) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'fu-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(toast.k); toast.k = setTimeout(function () { toastEl.classList.remove('on'); }, 2600);
  };

  /* ---------- marco: encabezado, menú y barra inferior ---------- */
  function buildChrome() {
    if (!mc || $('.fu-top')) return;
    var zOpts = ZONAS.map(function (z) { return '<option value="' + z[1] + '">' + z[0] + '</option>'; }).join('');
    var top = document.createElement('div');
    top.className = 'fu-ui fu-top';
    top.innerHTML = '<div class="fu-top-in">' +
      '<button class="fu-burger" id="fu-bg" aria-label="Abrir menú">' + ico('menu', 28).replace('stroke-width="2.2"', 'stroke-width="3"') + '</button>' +
      '<img class="fu-logo" src="img/logo-fairy.png" alt="Fairy Agency">' +
      '<div class="fu-clock"><div class="t">⏰ Mi Horario Salsa</div><div class="r"><div><small>Colombia</small><b id="fu-tc">--</b></div><div><select id="fu-zs" aria-label="País">' + zOpts + '</select><b id="fu-tz">--</b></div></div></div>' +
      '<div class="fu-sz"><div class="fu-szb"><button id="fu-dn" aria-label="Letra más pequeña" style="font-size:11px">A−</button><button id="fu-up" aria-label="Letra más grande" style="font-size:15px">A+</button></div><span>Personaliza tu vista</span></div></div>';
    var nav = document.createElement('nav');
    nav.className = 'fu-ui fu-nav'; nav.setAttribute('aria-label', 'Menú principal');
    var hubs = ['zona-streamer.html', 'fairy-academy.html', 'salsa.html', 'reportes-salsa.html', 'binance-streamer.html', 'noticias.html', 'reglamento-interno.html'];
    var active = hubs.indexOf(file) >= 0 ? 'inicio' : file === 'mi-ruta.html' ? 'ruta' : file === 'biblioteca.html' ? 'lib' : file === 'ayuda.html' ? 'ayuda' : '';
    var tabs = [['inicio', 'zona-streamer.html', 'Inicio', 'home'], ['ruta', 'mi-ruta.html', 'Mi ruta', 'ruta'], ['lib', 'biblioteca.html', 'Biblioteca', 'lib'], ['ayuda', 'ayuda.html', 'Ayuda', 'help']];
    nav.innerHTML = '<div class="fu-nav-in">' + tabs.map(function (t) {
      return '<a href="' + t[1] + '" class="' + (active === t[0] ? 'on' : '') + '"' + (active === t[0] ? ' aria-current="page"' : '') + '>' + ico(t[3], 24) + t[2] + '</a>';
    }).join('') + '</div>';
    var veil = document.createElement('div'); veil.className = 'fu-ui fu-veil'; veil.id = 'fu-veil';
    var dr = document.createElement('aside'); dr.className = 'fu-ui fu-drawer'; dr.setAttribute('aria-label', 'Menú');
    dr.innerHTML = '<div class="dl"><img src="img/logo-fairy.png" alt="Fairy Agency"></div>' +
      '<a class="wa" href="' + wa('') + '" target="_blank" rel="noopener">' + ico('wa', 22) + 'Contactar agencia</a>' +
      MENU.map(function (m, i) {
        var icon = m[1] === 'S' ? '<b style="font-weight:900;font-size:17px;width:22px;text-align:center">S</b>' : '<i class="fa-solid ' + m[1] + '" style="width:22px;text-align:center"></i>';
        return '<button class="fu-acc" data-acc="' + i + '"><span style="display:flex;align-items:center;gap:10px">' + icon + m[0] + '</span><span>▾</span></button><div class="sub" id="fu-sl' + i + '">' +
          m[2].map(function (s) { return '<a href="' + s[1] + '"' + (s[1] === file ? ' class="here"' : '') + '>' + s[0] + '</a>'; }).join('') + '</div>';
      }).join('') +
      '<button class="out fu-acc" id="fu-out" style="color:#FF4D4D">' + ico('out', 22) + 'Salir</button>';
    mc.insertBefore(top, mc.firstChild);
    mc.appendChild(nav); mc.appendChild(veil); mc.appendChild(dr);

    // abrir/cerrar menú
    var setMenu = function (o) { mc.classList.toggle('fu-open', o); };
    $('#fu-bg').onclick = function () { setMenu(true); };
    veil.onclick = function () { setMenu(false); };
    dr.addEventListener('click', function (e) {
      var a = e.target.closest('[data-acc]');
      if (a) { a.classList.toggle('on'); $('#fu-sl' + a.dataset.acc).classList.toggle('on'); }
    });
    $('#fu-out').onclick = function () { if (typeof window.logout === 'function') window.logout(); else { localStorage.clear(); location.href = 'zona-streamer.html'; } };
    // abre por defecto el grupo donde estás
    MENU.forEach(function (m, i) { if (m[2].some(function (s) { return s[1] === file; })) { var b = dr.querySelector('[data-acc="' + i + '"]'); b.classList.add('on'); $('#fu-sl' + i).classList.add('on'); } });

    // tamaño de letra A− / A+ (se recuerda entre páginas)
    var applyZoom = function () {
      var z = read('fairyFz', 1);
      Array.prototype.forEach.call(mc.children, function (c) { if (!c.classList.contains('fu-ui')) c.style.zoom = z; });
    };
    var setZ = function (d) { var z = Math.max(0.9, Math.min(1.35, Math.round((read('fairyFz', 1) + d) * 100) / 100)); write('fairyFz', z); applyZoom(); };
    $('#fu-up').onclick = function () { setZ(0.1); };
    $('#fu-dn').onclick = function () { setZ(-0.1); };
    applyZoom();

    // reloj: Colombia + el país que elija
    var zs = $('#fu-zs'); zs.value = read('fairyZone', 'America/Mexico_City') || 'America/Mexico_City';
    if (!zs.value) zs.selectedIndex = 0;
    var fmt = function (tz) { try { return new Date().toLocaleTimeString('es', { timeZone: tz, hour: 'numeric', minute: '2-digit' }); } catch (e) { return '--'; } };
    var tick = function () { $('#fu-tc').textContent = fmt('America/Bogota'); $('#fu-tz').textContent = fmt(zs.value); };
    zs.onchange = function () { write('fairyZone', zs.value); tick(); };
    tick(); setInterval(tick, 30000);
  }

  /* ---------- avance (Mi ruta / Sigue donde lo dejaste) ---------- */
  function trackVisit() {
    if (localStorage.getItem('fairyAccess') !== 'true') return;
    var item = byFile(file);
    if (!item) return;
    var v = read('fairyVisited', []);
    if (v.indexOf(file) < 0) { v.push(file); write('fairyVisited', v); }
    write('fairyLast', { f: file, t: item[1] });
  }

  /* ---------- pantallas propias ---------- */
  function firstName() {
    var n = localStorage.getItem('fairyNombre') || '';
    n = n.replace(/^Hola\s+/i, '').replace(/[^\p{L}\s'-]/gu, '').trim();
    return n.split(/\s+/)[0] || '';
  }
  function renderHome() {
    var h = $('#fu-hello'); if (h) { var n = firstName(); h.textContent = (n ? 'Hola, ' + n + '. ' : '') + 'Todo lo que necesitas, en un solo lugar.'; }
    var c = $('#fu-continue');
    if (c) {
      var last = read('fairyLast', null), it = last && byFile(last.f);
      c.innerHTML = it ? '<a class="fu-cont" href="' + it[0] + '"><i class="fa-solid fa-circle-play"></i><span><b>' + esc(it[1]) + '</b><small>Toca para seguir</small></span></a>'
        : '<a class="fu-cont" href="nuevo-empieza.html"><i class="fa-solid fa-circle-play"></i><span><b>Empieza aquí</b><small>Tu primera lección</small></span></a>';
    }
  }
  var rtab = 'tec';
  function renderRoute() {
    var box = $('#fu-route'); if (!box) return;
    var vis = read('fairyVisited', []), list = RUTA[rtab], done = 0, now = -1;
    list.forEach(function (f, i) { if (vis.indexOf(f) >= 0) done++; else if (now < 0) now = i; });
    var html = '<div class="fu-tabs">' + [['tec', 'Técnica'], ['est', 'Estrategia']].map(function (t) { return '<button class="fu-pill ' + (rtab === t[0] ? 'on' : '') + '" data-rt="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>';
    html += '<div class="fu-prog"><h4>Tu avance en ' + (rtab === 'tec' ? 'Técnica' : 'Estrategia') + '</h4><div class="fu-bar"><i style="width:' + Math.round(done / list.length * 100) + '%"></i></div><small>' + done + ' de ' + list.length + ' lecciones vistas</small></div><div style="margin-top:14px">';
    list.forEach(function (f, i) {
      var it = byFile(f) || [f, f, '', '', '']; var d = vis.indexOf(f) >= 0, n = i === now;
      html += '<a class="fu-step ' + (d ? 'done' : n ? 'now' : '') + '" href="' + f + '"><span class="n">' + (d ? '✓' : (i + 1)) + '</span><span><b>' + esc(it[1]) + '</b><small>' + (d ? 'Vista' : n ? 'Sigue aquí' : esc(it[2])) + '</small></span>' + (n ? '<span class="go">Empezar</span>' : '') + '</a>';
    });
    box.innerHTML = html + '</div><p class="fu-note">Tu avance se guarda en este teléfono. Lo que ves aquí son las lecciones que ya abriste.</p>';
  }
  var lcat = 'Todo';
  function renderLib() {
    var box = $('#fu-lib'); if (!box) return;
    var qi = $('#fu-q'), q = qi ? qi.value.trim().toLowerCase() : '';
    $('#fu-pills').innerHTML = CATS.map(function (c) { return '<button class="fu-pill ' + (c === lcat ? 'on' : '') + '" data-cat="' + c + '">' + c + '</button>'; }).join('');
    var r = BIBLIOTECA.filter(function (x) { return (lcat === 'Todo' || x[3] === lcat) && (!q || (x[1] + ' ' + x[2] + ' ' + x[3]).toLowerCase().indexOf(q) >= 0); });
    box.innerHTML = r.length ? r.map(function (x) { return '<a class="fu-row" href="' + x[0] + '"><i class="fa-solid ' + x[4] + '"></i><span style="flex:1"><b>' + esc(x[1]) + '</b><small>' + esc(x[2]) + '</small></span></a>'; }).join('')
      : '<p class="fu-empty">No encontré eso. Prueba con el Fairy Soporte Bot.</p>';
  }

  /* ---------- bots ---------- */
  var sheet, body, mode = '', flowDone = {};
  function buildSheet() {
    if (sheet) return;
    sheet = document.createElement('section'); sheet.className = 'fu-sheet'; sheet.setAttribute('aria-label', 'Asistente');
    sheet.innerHTML = '<div class="fu-sh"><div class="av" id="fu-sav"></div><div class="t"><b id="fu-stt"></b><small id="fu-ssub"></small></div><button class="x" id="fu-cl" aria-label="Cerrar">×</button></div><div class="fu-body" id="fu-body"></div>' +
      '<a class="fu-person-b" id="fu-pp" target="_blank" rel="noopener" href="#">' + ico('wa', 18) + 'Hablar con una persona</a>' +
      '<div class="fu-ask"><input id="fu-msg" placeholder="Escribe tu pregunta" aria-label="Pregunta"><button id="fu-send" aria-label="Enviar">' + ico('send', 22) + '</button></div>';
    document.body.appendChild(sheet); body = $('#fu-body');
    $('#fu-cl').onclick = closeBot;
    $('#fu-send').onclick = ask; $('#fu-msg').onkeydown = function (e) { if (e.key === 'Enter') ask(); };
  }
  function closeBot() { if (sheet) sheet.classList.remove('on'); document.body.style.overflow = ''; }
  function bubble(html, me) { var d = document.createElement('div'); d.className = 'fu-m' + (me ? ' me' : ''); d.innerHTML = html; body.appendChild(d); d.scrollIntoView({ block: 'end', behavior: 'smooth' }); return d; }
  function opts(d, list) {
    var o = document.createElement('div'); o.className = 'fu-opts';
    list.forEach(function (it) { var b = document.createElement('button'); b.className = 'fu-opt'; b.textContent = it[0]; b.onclick = function () { bubble(esc(it[0]), true); setTimeout(it[1], 300); }; o.appendChild(b); });
    d.appendChild(o);
  }
  function card(txt, label, href, src) { var d = bubble(txt); d.insertAdjacentHTML('beforeend', '<a class="fu-go" href="' + href + '">' + esc(label) + '</a><div class="src">Fuente: ' + esc(src) + '</div>'); }
  function flow(key) {
    var f = FLOWS[key], i = 0, n = f.pasos.length, w = document.createElement('div'); w.className = 'fu-m'; w.style.width = '100%'; w.style.maxWidth = '100%'; w.style.boxSizing = 'border-box'; body.appendChild(w);
    var draw = function () {
      var p = f.pasos[i], z = p[2];
      w.innerHTML = '<div class="fu-flow"><div class="tx">' + esc(p[0]) + '</div><div class="fu-ph"><img src="' + p[1] + '" alt="Paso ' + (i + 1) + '"><button class="fu-spot" aria-label="Tocar aquí" style="left:' + z[0] + '%;top:' + z[1] + '%;width:' + z[2] + '%;height:' + z[3] + '%"></button></div>' +
        '<div class="cnt">Paso ' + (i + 1) + ' de ' + n + '</div><div class="bt"><button class="g" id="fu-pv"' + (i ? '' : ' disabled style="opacity:.35"') + '>Atrás</button><button class="p" id="fu-nx">' + (i < n - 1 ? 'Siguiente' : '¡Listo!') + '</button></div></div>' +
        (i === n - 1 ? '<a class="fu-go" href="' + f.href + '">' + esc(f.fin) + '</a>' : '') + '<div class="src">Fuente: ' + esc(f.fuente) + '</div>';
      var nx = function () { if (i < n - 1) { i++; draw(); } else toast('¡Listo! Lo lograste.'); };
      w.querySelector('#fu-pv').onclick = function () { if (i > 0) { i--; draw(); } };
      w.querySelector('#fu-nx').onclick = nx; w.querySelector('.fu-spot').onclick = nx;
    };
    draw(); w.scrollIntoView({ block: 'end' });
  }
  var human = function (txt) { $('#fu-pp').href = wa(txt || 'Hola, necesito ayuda de una persona del equipo.'); };
  function route(v) {
    var l = v.toLowerCase();
    if (/no lleg|disput|bloque|perd/.test(l)) { var d = bubble('Los pagos que no llegan los revisa una persona del equipo, para cuidar tu dinero. Te conviene escribirnos y adjuntar tu ID.'); d.insertAdjacentHTML('beforeend', '<a class="fu-go" target="_blank" rel="noopener" href="' + wa('Hola, mi pago no ha llegado. Mi ID es: ') + '">Escribir a la agencia por WhatsApp</a>'); }
    else if (/advertencia|sanci|penaliz/.test(l)) card('Aquí está qué significa cada advertencia y cómo evitarla.', 'Abrir: Advertencias de SALSA', 'advertencias-salsa.html', 'Advertencias de SALSA');
    else if (/horario|hora|corte/.test(l)) bubble('Tu horario está arriba, en «Mi Horario Salsa». Elige tu país y verás la hora en tu zona. El corte diario es a las 7 PM hora Colombia.');
    else if (/transfer|retir|cobr|pago|dinero/.test(l)) flow('transferencia');
    else if (/encu[eé]ntrame|visib|disponible/.test(l)) flow('encuentrame');
    else if (/cuenta bancaria|banco/.test(l)) card('Tienes una guía completa para registrar tu cuenta bancaria.', 'Abrir guía: Pago bancario', 'cuenta-bancaria.html', 'Pago bancario');
    else if (/binance/.test(l)) card('Para poner tu dirección de Binance sigue la guía de vinculación.', 'Abrir guía: Vincular Binance', 'vincular-binance.html', 'Vinculación Binance');
    else if (/match/.test(l)) card('Aquí encuentras cómo funciona el match en SALSA.', 'Abrir guía: Match SALSA', 'match-salsa.html', 'Match y Bono Match');
    else if (/reporte/.test(l)) card('El reporte diario se envía antes del corte de las 7 PM hora Colombia.', 'Abrir: Reporte diario', 'reportes-salsa.html', 'Reporte diario');
    else { var o = bubble('Eso no lo encuentro en el campus y no quiero inventarte nada. ¿Te comunico con una persona?'); opts(o, [['Sí, escribir a la agencia', function () { window.open(wa(v), '_blank'); }]]); }
  }
  function openBot(m) {
    buildSheet();
    var meta = { guia: ['Guía Fairy Bot', '24/7 disponible · te enseña a usar el campus', ico('acad', 22)], sop: ['Fairy Soporte Bot', '24/7 disponible · respuestas directas', ico('head', 22)] }[m];
    if (mode !== m) {
      mode = m; body.innerHTML = '';
      $('#fu-stt').textContent = meta[0]; $('#fu-ssub').textContent = meta[1]; $('#fu-sav').innerHTML = meta[2];
      var n = firstName(), hi = (n ? 'Hola, ' + n + '. ' : 'Hola. ');
      if (m === 'guia') opts(bubble(hi + 'Te enseño a usar el campus. ¿Qué quieres ver?'), [
        ['¿Cómo está organizado el campus?', function () { opts(bubble('El campus tiene tres partes:<br>• <b>SALSA</b>: cómo usar la app, perfil, lives, reglas y herramientas.<br>• <b>Fairy Academy</b>: capacitaciones, tutoriales y tips.<br>• <b>Reportes, Binance, Noticias y Reglamento</b>: lo del día a día.'), [['Mostrarme el Centro Streamer', function () { flow('encuentrame'); }]]); }],
        ['Mostrarme el Centro Streamer paso a paso', function () { flow('encuentrame'); }],
        ['Quiero buscar un tema', function () { location.href = 'biblioteca.html'; }]]);
      else opts(bubble(hi + 'Soy el soporte de Fairy. Cuéntame qué pasó o elige una duda:'), [
        ['Mi pago no llegó', function () { route('no llegó'); }], ['¿Cómo hago mis cobros?', function () { route('cobros'); }], ['¿Cómo introduzco mi cuenta bancaria?', function () { route('cuenta bancaria'); }],
        ['¿Cómo pongo mi dirección de Binance?', function () { route('binance'); }], ['¿Cómo hago match?', function () { route('match'); }], ['Me llegó una advertencia', function () { route('advertencia'); }], ['¿Cómo cambio mi horario?', function () { route('horario'); }]]);
      human('Hola, necesito ayuda de una persona del equipo.');
    }
    sheet.classList.add('on'); document.body.style.overflow = 'hidden';
  }
  function ask() { var i = $('#fu-msg'), v = i.value.trim(); if (!v) return; i.value = ''; bubble(esc(v), true); human(v); setTimeout(function () { route(v); }, 300); }
  window.FairyUI = { openBot: openBot };

  /* ---------- arranque ---------- */
  function refresh() { renderHome(); renderRoute(); renderLib(); }
  function init() {
    buildChrome(); trackVisit(); refresh();
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fu-bot]'); if (b) { openBot(b.getAttribute('data-fu-bot')); return; }
      var t = e.target.closest('[data-rt]'); if (t) { rtab = t.dataset.rt; renderRoute(); return; }
      var c = e.target.closest('[data-cat]'); if (c) { lcat = c.dataset.cat; renderLib(); return; }
      var p = e.target.closest('[data-fu-person]'); if (p) { p.href = wa('Hola, necesito hablar con una persona del equipo.'); }
    });
    var q = $('#fu-q'); if (q) q.oninput = renderLib;
    // si la persona inicia sesión sin recargar la página, se actualiza todo al mostrarse el contenido
    if (mc && window.MutationObserver) new MutationObserver(function () { if (mc.style.display !== 'none') { trackVisit(); refresh(); } }).observe(mc, { attributes: true, attributeFilter: ['style'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
