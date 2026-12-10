/* =========================================================================
   Materias Finales — modo Arcade (gamificación)
   XP, niveles, rachas diarias, logros, sonidos y minijuegos.
   Genérico: usa los datos de cada materia (quiz, conceptos, ramas, juegos).
   ========================================================================= */
(function () {
  'use strict';
  const U = () => App.util;
  const $ = s => document.querySelector(s);
  const esc = s => U().esc(s);
  const barajar = a => U().barajar(a);
  const ir = (...p) => U().ir(...p);
  const P = () => $('#principal');

  /* ---------------- estado del jugador (por materia) ---------------- */
  const K = mid => 'mf-juego-' + mid;
  const base = () => ({ xp: 0, dias: [], logros: {}, records: {}, ramas: {}, diario: '', n: { ok: 0, partidas: 0, perfectas: 0, maxCombo: 0, se: 0, sec: 0, clas: 0, oral: 0, diarios: 0 } });
  function st(mid) {
    try { const s = Object.assign(base(), JSON.parse(localStorage.getItem(K(mid))) || {}); s.n = Object.assign(base().n, s.n); return s; } catch (e) { return base(); }
  }
  const guardar = (mid, s) => localStorage.setItem(K(mid), JSON.stringify(s));
  const hoy = () => new Date().toLocaleDateString('sv');   // AAAA-MM-DD local

  /* niveles */
  const umbral = L => 40 * (L - 1) * L;                       // XP total para llegar al nivel L
  const nivelDe = xp => { let L = 1; while (xp >= umbral(L + 1)) L++; return L; };
  const TITULOS = ['Pasante', 'Cadete', 'Auxiliar administrativo', 'Analista junior', 'Analista', 'Supervisor', 'Jefe de sección', 'Jefe de departamento',
    'Subgerente', 'Gerente', 'Gerente general', 'Director', 'CEO', 'Consultor estrella', 'Discípulo de Drucker', 'Fayol reencarnado', 'Leyenda de la Administración'];
  const titulo = L => TITULOS[Math.min(L - 1, TITULOS.length - 1)];

  function racha(s) {
    const d = new Set(s.dias); let n = 0; const x = new Date();
    if (!d.has(hoy())) x.setDate(x.getDate() - 1);           // la racha sigue viva si estudiaste ayer
    while (d.has(x.toLocaleDateString('sv'))) { n++; x.setDate(x.getDate() - 1); }
    return n;
  }

  /* logros */
  const LOGROS = [
    ['primera', '🎮', 'Primer paso', 'Jugá tu primera partida', s => s.n.partidas >= 1],
    ['combo5', '🔥', 'En llamas', 'Llegá a un combo de 5', s => s.n.maxCombo >= 5],
    ['combo10', '☄️', 'Imparable', 'Llegá a un combo de 10', s => s.n.maxCombo >= 10],
    ['ok50', '✅', 'Medio centenar', '50 respuestas correctas', s => s.n.ok >= 50],
    ['ok250', '🏅', 'Máquina de responder', '250 respuestas correctas', s => s.n.ok >= 250],
    ['ok1000', '🏆', 'Mil y contando', '1000 respuestas correctas', s => s.n.ok >= 1000],
    ['perfecta', '💎', 'Partida perfecta', 'Terminá una trivia sin perder vidas', s => s.n.perfectas >= 1],
    ['racha3', '📅', 'Constancia', 'Estudiá 3 días seguidos', s => racha(s) >= 3],
    ['racha7', '🗓️', 'Semana completa', 'Estudiá 7 días seguidos', s => racha(s) >= 7],
    ['nivel5', '⭐', 'Analista', 'Llegá al nivel 5', s => nivelDe(s.xp) >= 5],
    ['nivel10', '🌟', 'Gerente', 'Llegá al nivel 10', s => nivelDe(s.xp) >= 10],
    ['se25', '🧠', 'Cabeza llena', 'Marcá 25 conceptos como "Lo sé"', s => s.n.se >= 25],
    ['se100', '🎓', 'Listo para el final', 'Marcá 100 conceptos como "Lo sé"', s => s.n.se >= 100],
    ['sec5', '🧩', 'Ordenado', 'Completá 5 secuencias', s => s.n.sec >= 5],
    ['clas5', '🗂️', 'Clasificador', 'Completá 5 juegos de clasificar', s => s.n.clas >= 5],
    ['oral10', '🎤', 'Oratoria de examen', '10 preguntas de desarrollo con 80% o más', s => s.n.oral >= 10],
    ['diario', '☀️', 'Desafío cumplido', 'Completá un desafío del día', s => s.n.diarios >= 1]
  ];

  /* ---------------- efectos: sonido, confeti, textos flotantes, avisos ---------------- */
  let ctxA = null;
  const sonidoOn = () => localStorage.getItem('mf-sonido') !== 'off';
  function tono(f, t0, dur, tipo = 'sine', vol = .08) {
    if (!sonidoOn()) return;
    try {
      ctxA = ctxA || new (window.AudioContext || window.webkitAudioContext)();
      const o = ctxA.createOscillator(), g = ctxA.createGain();
      o.type = tipo; o.frequency.value = f; o.connect(g); g.connect(ctxA.destination);
      const t = ctxA.currentTime + t0;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.start(t); o.stop(t + dur);
    } catch (e) { }
  }
  const SFX = {
    ok: (combo = 0) => { const b = 520 + Math.min(combo, 10) * 40; tono(b, 0, .12); tono(b * 1.5, .08, .16); },
    mal: () => { tono(180, 0, .25, 'sawtooth', .05); tono(140, .1, .3, 'sawtooth', .05); },
    nivel: () => [523, 659, 784, 1046].forEach((f, i) => tono(f, i * .1, .25, 'triangle')),
    click: () => tono(700, 0, .05, 'square', .03),
    fin: () => [392, 523, 659].forEach((f, i) => tono(f, i * .12, .3, 'triangle'))
  };

  let particulas = [], animando = false, ultimo = 0;
  function confeti(n = 120, x = innerWidth / 2, y = innerHeight / 3) {
    const cv = $('#fx'); if (!cv) return;
    cv.width = innerWidth; cv.height = innerHeight;
    const cols = ['#2f5bd3', '#1f8a4c', '#f0a640', '#c0392b', '#b69cf0', '#00b8d9', '#ffd400'];
    for (let i = 0; i < n; i++) particulas.push({ x, y, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 3, r: Math.random() * 6 + 3, c: cols[i % cols.length], g: .35 + Math.random() * .2, rot: Math.random() * 6, fin: performance.now() + 2500 });
    if (!animando) { animando = true; ultimo = performance.now(); requestAnimationFrame(paso); }
  }
  function paso(ts) {
    const cv = $('#fx'), c = cv.getContext('2d');
    const k = Math.min(4, (ts - ultimo) / 16.7); ultimo = ts;
    c.clearRect(0, 0, cv.width, cv.height);
    particulas = particulas.filter(p => ts < p.fin && p.y < cv.height + 20);
    particulas.forEach(p => { p.vy += p.g * k; p.x += p.vx * k; p.y += p.vy * k; p.rot += .2 * k; c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillStyle = p.c; c.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6); c.restore(); });
    if (particulas.length) requestAnimationFrame(paso); else { animando = false; c.clearRect(0, 0, cv.width, cv.height); }
  }
  function flotante(txt, el, cls = '') {
    const r = el ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0 };
    const d = document.createElement('div');
    d.className = 'flot ' + cls; d.textContent = txt;
    d.style.left = (r.left + r.width / 2) + 'px'; d.style.top = r.top + 'px';
    document.body.appendChild(d); setTimeout(() => d.remove(), 1100);
  }
  function aviso(html, cls = '') {
    const box = $('#toasts'); if (!box) return;
    const d = document.createElement('div'); d.className = 'toast ' + cls; d.innerHTML = html;
    box.appendChild(d); setTimeout(() => d.classList.add('fuera'), 3800); setTimeout(() => d.remove(), 4400);
  }
  const sacudir = el => { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };

  /* ---------------- XP ---------------- */
  function ganar(mid, xp, el) {
    const s = st(mid);
    const antes = nivelDe(s.xp);
    s.xp += Math.max(0, Math.round(xp));
    if (!s.dias.includes(hoy())) s.dias.push(hoy());
    const L = nivelDe(s.xp);
    revisarLogros(mid, s);
    guardar(mid, s);
    if (xp > 0 && el) flotante('+' + Math.round(xp) + ' XP', el, 'xp');
    if (L > antes) { SFX.nivel(); confeti(180); aviso(`<b>¡Subiste al nivel ${L}!</b><br>Ahora sos <i>${esc(titulo(L))}</i>`, 'nivel'); }
    pintarHUD();
    return s;
  }
  function revisarLogros(mid, s) {
    LOGROS.forEach(([id, ic, t, d, ok]) => {
      if (!s.logros[id] && ok(s)) { s.logros[id] = hoy(); setTimeout(() => { aviso(`<span class="t-ic">${ic}</span> <b>Logro desbloqueado</b><br>${esc(t)}`, 'logro'); confeti(60, innerWidth - 160, 80); }, 400); }
    });
  }
  function contar(mid, cambios) { const s = st(mid); Object.entries(cambios).forEach(([k, v]) => { s.n[k] = k === 'maxCombo' ? Math.max(s.n[k], v) : s.n[k] + v; }); revisarLogros(mid, s); guardar(mid, s); }
  function record(mid, juego, pts) { const s = st(mid); const prev = s.records[juego] || 0; if (pts > prev) { s.records[juego] = pts; guardar(mid, s); } return { prev, nuevo: pts > prev }; }

  /* ---------------- HUD de la cabecera ---------------- */
  function materiaActual() { const r = U().ruta(); return r[0] === 'm' && U().materias[r[1]] ? U().materias[r[1]] : null; }
  function pintarHUD() {
    const box = $('#hud'); if (!box) return;
    const m = materiaActual();
    if (!m) { box.innerHTML = ''; return; }
    const s = st(m.id), L = nivelDe(s.xp), a = umbral(L), b = umbral(L + 1), r = racha(s);
    box.innerHTML = `<a class="hud-in" href="${ir('m', m.id, 'arcade')}" title="${esc(titulo(L))} · ${s.xp} XP · racha de ${r} día(s)">
      <span class="hud-nv">Nv ${L}</span><span class="hud-bar"><i style="width:${(s.xp - a) / (b - a) * 100}%"></i></span>
      <span class="hud-racha ${r ? 'viva' : ''}">🔥${r}</span></a>
      <button class="btn-icono hud-son" title="Sonido">${sonidoOn() ? '🔊' : '🔇'}</button>`;
    box.querySelector('.hud-son').onclick = () => { localStorage.setItem('mf-sonido', sonidoOn() ? 'off' : 'on'); pintarHUD(); };
  }

  /* ---------------- generación de preguntas ---------------- */
  let filtroU = '';
  let timers = [];
  const limpiar = () => { timers.forEach(t => { clearInterval(t); clearTimeout(t); }); timers = []; };
  window.addEventListener('hashchange', () => { limpiar(); setTimeout(pintarHUD, 0); });

  const idsDe = (m, uid) => uid ? (m.unidades.find(u => u.id === uid)?.temas.flatMap(t => t.items) || []) : m.orden;
  const sinTags = s => U().sinTags(s).replace(/\s+/g, ' ').trim();
  const corto = (s, n) => s.length > n ? s.slice(0, n).replace(/\s\S*$/, '') + '…' : s;
  function enmascarar(c, texto) {
    let t = texto;
    const palabras = c.t.split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/).filter(w => w.length >= 5);
    palabras.forEach(w => { t = t.replace(new RegExp('\\b' + w.slice(0, Math.max(5, w.length - 2)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]*', 'gi'), '___'); });
    return t;
  }
  function vecinos(m, cid, ids, n) {
    const t = (m.conceptos[cid].ubic || [])[0]?.t;
    const mismoTema = t ? t.items.filter(x => x !== cid) : [];
    const resto = ids.filter(x => x !== cid && !mismoTema.includes(x) && m.conceptos[x].r);
    return [...barajar(mismoTema), ...barajar(resto)].slice(0, n);
  }
  function preguntaDef(m, cid, ids) {
    const c = m.conceptos[cid], otros = vecinos(m, cid, ids, 3);
    if (Math.random() < .55) {
      return { q: `¿Qué concepto es?<div class="q-def">“${esc(corto(enmascarar(c, sinTags(c.r)), 260))}”</div>`, o: [c.t, ...otros.map(x => m.conceptos[x].t)].map(esc), a: 0, c: cid, x: '' };
    }
    return { q: `¿Cuál es la descripción de <b>${esc(c.t)}</b>?`, o: [c, ...otros.map(x => m.conceptos[x])].map(k => esc(corto(enmascarar(k, sinTags(k.r)), 170))), a: 0, c: cid, x: '', largo: true };
  }
  function poolTrivia(m, uid) {
    const ids = idsDe(m, uid), set = new Set(ids);
    const banco = m.preguntas.filter(p => !uid || p.u === uid || set.has(p.c));
    const defs = ids.filter(c => m.conceptos[c].r).map(cid => preguntaDef(m, cid, ids));
    return barajar([...banco, ...barajar(defs).slice(0, Math.max(banco.length, 20))]);
  }

  /* RNG con semilla para el desafío del día */
  function rng(seed) { let a = 0; for (const ch of seed) a = (a * 31 + ch.charCodeAt(0)) | 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ---------------- vistas ---------------- */
  const JUEGOS = [
    ['trivia', '⚡', 'Trivia contrarreloj', '15 segundos por pregunta, 3 vidas y combos que multiplican tus puntos.'],
    ['vf', '🎯', 'Verdadero o falso relámpago', '60 segundos. ¿Cuántas acertás? Usá ← y → para ir rápido.'],
    ['parejas', '🔗', 'Uní las parejas', 'Uní cada concepto con su definición contra reloj.'],
    ['orden', '🧩', 'Ordená la secuencia', 'Procesos, etapas y pirámides: tocá los pasos en el orden correcto.'],
    ['clasif', '🗂️', 'Clasificá', '¿Higiénico o motivacional? ¿Interno o externo? Mandá cada tarjeta a su lugar.'],
    ['oral', '🎤', 'Simulador de examen', 'Preguntas desarrolladas como en el final: pensá, escribí y autoevaluate.']
  ];

  function chipsUnidad(m) {
    return `<div class="chips-u"><span>Jugar con:</span>${[['', 'Todas'], ...m.unidades.map(u => [u.id, 'U' + u.n])].map(([id, t]) =>
      `<button class="chip-u ${filtroU === id ? 'on' : ''}" data-u="${id}" title="${id ? esc(m.unidades.find(u => u.id === id).t) : 'Todas las unidades'}">${t}</button>`).join('')}</div>`;
  }
  function enlazarChips(m, repintar) { P().querySelectorAll('.chip-u').forEach(b => b.onclick = () => { filtroU = b.dataset.u; SFX.click(); repintar(); }); }

  function vistaArcade(m, r) {
    limpiar();
    const sub = r[3] || '';
    const V = { trivia: () => trivia(m, false), diario: () => trivia(m, true), vf: () => vf(m), parejas: () => parejas(m), orden: () => orden(m), clasif: () => clasif(m), oral: () => oral(m, r[4]) };
    if (V[sub]) return V[sub]();
    const s = st(m.id), L = nivelDe(s.xp), a = umbral(L), b = umbral(L + 1), rc = racha(s);
    const hechoHoy = s.diario === hoy();
    const ramasOk = Object.values(s.ramas).filter(x => x >= .8).length;
    P().innerHTML = `<section class="arcade">
      <div class="perfil">
        <div class="pf-nv"><div class="pf-num">${L}</div><div>nivel</div></div>
        <div class="pf-info"><div class="pf-tit">${esc(titulo(L))}</div>
          <div class="pf-bar"><i style="width:${(s.xp - a) / (b - a) * 100}%"></i></div>
          <div class="pf-sub">${s.xp} XP · faltan ${b - s.xp} para el nivel ${L + 1}</div></div>
        <div class="pf-stats"><div><b class="${rc ? 'fuego' : ''}">🔥 ${rc}</b><span>días de racha</span></div><div><b>✅ ${s.n.ok}</b><span>correctas</span></div><div><b>⚡ ${s.n.maxCombo}</b><span>mejor combo</span></div><div><b>🎤 ${ramasOk}/${m.ramasItems.length}</b><span>desarrollo dominadas</span></div></div>
      </div>
      <a class="diario ${hechoHoy ? 'hecho' : ''}" href="${ir('m', m.id, 'arcade', 'diario')}">
        <span class="d-ic">${hechoHoy ? '✔️' : '☀️'}</span><span><b>Desafío del día</b><br><small>${hechoHoy ? 'Ya lo hiciste hoy. Volvé mañana (podés repetirlo sin bonus).' : '10 preguntas iguales para todos hoy · +50 XP de bonus'}</small></span><span class="d-go">Jugar ▶</span></a>
      ${chipsUnidad(m)}
      <div class="juegos">${JUEGOS.map(([id, ic, t, d]) => `<a class="juego j-${id}" href="${ir('m', m.id, 'arcade', id)}"><span class="j-ic">${ic}</span><b>${t}</b><small>${d}</small>${s.records[id] ? `<span class="j-rec">🏆 récord ${s.records[id]}</span>` : ''}</a>`).join('')}</div>
      <h2>Logros <small>${Object.keys(s.logros).length}/${LOGROS.length}</small></h2>
      <div class="logros">${LOGROS.map(([id, ic, t, d]) => `<div class="logro ${s.logros[id] ? 'si' : ''}" title="${esc(d)}"><span>${ic}</span><b>${esc(t)}</b><small>${esc(d)}</small></div>`).join('')}</div>
      <p class="nota">Cómo se gana XP: respuestas correctas, combos, récords, marcar conceptos como "Lo sé" y responder bien en el Quiz. El progreso se guarda en este navegador.</p>
    </section>`;
    enlazarChips(m, () => vistaArcade(m, r));
  }

  function cabJuego(m, titulo, extra = '') {
    return `<div class="j-cab"><a class="j-volver" href="${ir('m', m.id, 'arcade')}">← Arcade</a><b>${titulo}</b><span class="j-filtro">${filtroU ? 'U' + m.unidades.find(u => u.id === filtroU).n : 'Todas las unidades'}</span>${extra}</div>`;
  }
  function pantallaFin(m, { titulo, puntos, juego, xp, lineas = [], errores = [], otra }) {
    const rec = juego ? record(m.id, juego, puntos) : { nuevo: false };
    contar(m.id, { partidas: 1 });
    ganar(m.id, xp + (rec.nuevo && rec.prev ? 20 : 0));
    SFX.fin();
    if (rec.nuevo) confeti(200);
    P().innerHTML = `<section class="fin">
      <div class="fin-tit">${titulo}</div>
      <div class="fin-pts">${puntos}<small>puntos</small></div>
      ${rec.nuevo ? `<div class="fin-rec">🏆 ¡Nuevo récord!${rec.prev ? ` (antes ${rec.prev})` : ''}</div>` : juego ? `<div class="fin-sub">Récord: ${rec.prev}</div>` : ''}
      <div class="fin-xp">+${Math.round(xp + (rec.nuevo && rec.prev ? 20 : 0))} XP</div>
      ${lineas.length ? `<ul class="fin-lin">${lineas.map(l => `<li>${l}</li>`).join('')}</ul>` : ''}
      <div class="u-acc"><button class="btn grande" data-a="otra">Jugar de nuevo ↻</button><a class="btn sec" href="${ir('m', m.id, 'arcade')}">Volver al arcade</a></div>
      ${errores.length ? `<h3>Para repasar</h3><ul class="errores">${errores.map(p => `<li><div>${p.q}</div><div class="ok">✔ ${p.o[p.a]}</div>${p.x ? `<small>${p.x}</small>` : ''}${p.c ? ` <a href="${ir('m', m.id, 'c', p.c)}">→ ${esc(m.conceptos[p.c].t)}</a>` : ''}</li>`).join('')}</ul>` : ''}
    </section>`;
    P().querySelector('[data-a=otra]').onclick = otra;
    U().teclado = e => { if (e.key === 'Enter') otra(); };
  }
  const marcarRep = (m, cid) => { if (cid && U().estado(m.id)[cid] !== 'rep') U().marcar(m.id, cid, 'rep'); };

  /* ---------- 1) Trivia contrarreloj (y desafío del día) ---------- */
  function trivia(m, diario) {
    limpiar();
    const SEG = 15;
    let preguntas;
    if (diario) {
      const rnd = rng(hoy() + m.id);
      const pool = m.preguntas.slice().sort((a, b) => (a.q < b.q ? -1 : 1));
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      preguntas = pool.slice(0, 10);
    } else preguntas = poolTrivia(m, filtroU);
    let i = 0, vidas = diario ? Infinity : 3, combo = 0, maxCombo = 0, puntos = 0, aciertos = 0, errores = [];
    function mult() { return Math.min(5, 1 + Math.floor(combo / 3)); }
    function pintar() {
      limpiar();
      if (i >= preguntas.length || vidas <= 0) return terminar();
      const p = preguntas[i];
      const ops = barajar(p.o.map((t, k) => ({ t, ok: k === p.a })));
      P().innerHTML = `<section class="juego-pant">${cabJuego(m, diario ? '☀️ Desafío del día' : '⚡ Trivia contrarreloj')}
        <div class="marcador">
          <span class="vidas">${diario ? `Pregunta ${i + 1}/10` : '❤️'.repeat(vidas) + '<span class="vacia">' + '🖤'.repeat(3 - vidas) + '</span>'}</span>
          <span class="combo ${combo >= 3 ? 'caliente' : ''}">${combo ? `🔥 ${combo} · x${mult()}` : ''}</span>
          <span class="pts">${puntos}</span></div>
        <div class="reloj"><i></i></div>
        <div class="tarjeta-j" id="tj"><div class="pq">${p.q}</div>
          <div class="ops ${p.largo ? 'largas' : ''}">${ops.map((o, k) => `<button class="op-j" data-k="${k}"><kbd>${k + 1}</kbd><span>${o.t}</span></button>`).join('')}</div>
          <div class="fb-j" hidden></div></div>
        <div class="j-pie"><button class="btn grande" data-a="sig" hidden>Siguiente →</button></div></section>`;
      const barra = P().querySelector('.reloj i');
      
      const t0 = Date.now();
      timers.push(setTimeout(() => responder(-1), SEG * 1000));
      timers.push(setInterval(() => { barra.style.width = Math.max(0, 100 - (Date.now() - t0) / (SEG * 10)) + '%'; }, 100));
      const btns = [...P().querySelectorAll('.op-j')];
      btns.forEach(b => b.onclick = () => responder(+b.dataset.k));
      U().teclado = e => { const n = +e.key; if (n >= 1 && n <= ops.length) responder(n - 1); else if (e.key === 'Enter' && !P().querySelector('[data-a=sig]').hidden) avanzar(); };
      let listo = false;
      function responder(k) {
        if (listo) return; listo = true; limpiar();
        const ok = k >= 0 && ops[k].ok;
        btns.forEach((b, j) => b.classList.add(ops[j].ok ? 'bien' : (j === k ? 'mal' : 'nada')));
        const fb = P().querySelector('.fb-j');
        if (ok) {
          combo++; maxCombo = Math.max(maxCombo, combo); aciertos++;
          const resto = Math.max(0, SEG - (Date.now() - t0) / 1000);
          const gan = 100 * mult() + Math.round(resto * 10);
          puntos += gan;
          SFX.ok(combo); flotante('+' + gan, btns[k], 'pts');
          if (combo % 5 === 0) { confeti(70, innerWidth / 2, innerHeight / 2); aviso(`🔥 ¡Combo x${combo}!`, 'combo'); }
          contar(m.id, { ok: 1, maxCombo });
          fb.innerHTML = `<b class="ok">¡Bien!</b> ${p.x || ''}`; fb.hidden = !p.x;
          timers.push(setTimeout(avanzar, p.x ? 1700 : 750));
        } else {
          combo = 0; if (!diario) { vidas--; P().querySelector('.vidas').innerHTML = '❤️'.repeat(Math.max(0, vidas)) + '<span class="vacia">' + '🖤'.repeat(3 - Math.max(0, vidas)) + '</span>'; }
          P().querySelector('.combo').innerHTML = '';
          SFX.mal(); sacudir(P().querySelector('#tj'));
          errores.push(p); marcarRep(m, p.c);
          fb.innerHTML = `<b class="no">${k < 0 ? '⏰ ¡Se acabó el tiempo!' : 'No era esa.'}</b> ${p.x || ''}${p.c ? ` <a href="${ir('m', m.id, 'c', p.c)}" target="_blank">Ver concepto ↗</a>` : ''}`;
          fb.hidden = false;
          const sig = P().querySelector('[data-a=sig]'); sig.hidden = false; sig.onclick = avanzar; sig.focus();
        }
      }
    }
    function avanzar() { i++; pintar(); }
    function terminar() {
      limpiar();
      if (!diario && vidas === 3 && aciertos >= 10) contar(m.id, { perfectas: 1 });
      let xp = Math.round(puntos / 25);
      if (diario) { const s = st(m.id); if (s.diario !== hoy()) { s.diario = hoy(); s.n.diarios++; guardar(m.id, s); xp += 50; } }
      pantallaFin(m, { titulo: diario ? '☀️ Desafío del día completado' : vidas <= 0 ? '💀 Game over' : '🎉 ¡Terminaste todas!', puntos, juego: diario ? null : 'trivia', xp,
        lineas: [`${aciertos} correctas de ${i}`, `Mejor combo: ${maxCombo}`], errores, otra: () => trivia(m, diario) });
    }
    pintar();
  }

  /* ---------- 2) Verdadero o falso relámpago ---------- */
  function afirmaciones(m, uid) {
    const ids = idsDe(m, uid), set = new Set(ids);
    const banco = m.preguntas.filter(p => !uid || p.u === uid || set.has(p.c)).map(p => {
      const ver = Math.random() < .5, k = ver ? p.a : barajar(p.o.map((_, j) => j).filter(j => j !== p.a))[0];
      return { q: p.q, prop: p.o[k], v: ver, c: p.c, real: p.o[p.a] };
    });
    const defs = ids.filter(c => m.conceptos[c].r).map(cid => {
      const c = m.conceptos[cid], ver = Math.random() < .5, otro = vecinos(m, cid, ids, 1)[0];
      return { q: `“${esc(corto(enmascarar(c, sinTags(c.r)), 220))}”`, prop: 'Esto describe a: <b>' + esc(ver || !otro ? c.t : m.conceptos[otro].t) + '</b>', v: ver || !otro, c: cid, real: esc(c.t) };
    });
    return barajar([...banco, ...defs]);
  }
  function vf(m) {
    limpiar();
    const lista = afirmaciones(m, filtroU);
    let i = 0, pts = 0, racha = 0, mejor = 0, fin = Date.now() + 60000, errores = [], vistos = 0, jugando = false;
    P().innerHTML = `<section class="juego-pant">${cabJuego(m, '🎯 Verdadero o falso relámpago')}
      <div class="intro-j"><p>Tenés <b>60 segundos</b>. Cada acierto suma 1 punto (y 2 si venís en racha de 5). Cada error <b>resta 3 segundos</b>.</p>
      <p>Teclado: <kbd>←</kbd> Falso · <kbd>→</kbd> Verdadero</p><button class="btn grande" data-a="go">¡Empezar! ▶</button></div></section>`;
    P().querySelector('[data-a=go]').onclick = arrancar;
    U().teclado = e => { if (e.key === 'Enter' && !jugando) arrancar(); };
    function arrancar() {
      jugando = true; fin = Date.now() + 60000;
      P().innerHTML = `<section class="juego-pant">${cabJuego(m, '🎯 Verdadero o falso relámpago')}
        <div class="marcador"><span class="t-rest">60</span><span class="combo"></span><span class="pts">0</span></div>
        <div class="reloj"><i style="width:100%"></i></div>
        <div class="tarjeta-j vf-card" id="tj"></div>
        <div class="vf-btns"><button class="vf-b f" data-v="0">✘ Falso <kbd>←</kbd></button><button class="vf-b v" data-v="1">✔ Verdadero <kbd>→</kbd></button></div></section>`;
      P().querySelectorAll('.vf-b').forEach(b => b.onclick = () => resp(b.dataset.v === '1'));
      U().teclado = e => { if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'f') resp(false); if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'v') resp(true); };
      timers.push(setInterval(tick, 100));
      mostrar();
    }
    function tick() {
      const rest = Math.max(0, fin - Date.now());
      P().querySelector('.t-rest').textContent = Math.ceil(rest / 1000);
      P().querySelector('.reloj i').style.width = rest / 600 + '%';
      if (rest <= 0) terminar();
    }
    function mostrar() { const a = lista[i % lista.length]; P().querySelector('#tj').innerHTML = `<div class="vf-q">${a.q}</div><div class="vf-prop">${a.prop}</div>`; }
    function resp(v) {
      if (!jugando) return;
      const a = lista[i % lista.length]; vistos++;
      const card = P().querySelector('#tj');
      if (v === a.v) { racha++; mejor = Math.max(mejor, racha); const g = racha >= 5 ? 2 : 1; pts += g; SFX.ok(racha); flotante('+' + g, card, 'pts'); card.classList.add('flash-ok'); contar(m.id, { ok: 1, maxCombo: mejor }); }
      else { racha = 0; fin -= 3000; SFX.mal(); sacudir(card); flotante('−3 s', card, 'menos'); card.classList.add('flash-mal'); errores.push({ q: a.q, o: [a.real], a: 0, c: a.c, x: a.v ? 'Era verdadero.' : 'Era falso: ' + a.prop.replace(/<[^>]+>/g, '') }); marcarRep(m, a.c); }
      P().querySelector('.pts').textContent = pts;
      P().querySelector('.combo').innerHTML = racha >= 3 ? `🔥 ${racha}` : '';
      i++; setTimeout(() => { card.classList.remove('flash-ok', 'flash-mal'); mostrar(); }, 120);
    }
    function terminar() {
      if (!jugando) return; jugando = false; limpiar();
      pantallaFin(m, { titulo: '⏱️ ¡Tiempo!', puntos: pts, juego: 'vf', xp: pts * 3, lineas: [`${vistos - errores.length} aciertos de ${vistos}`, `Mejor racha: ${mejor}`], errores: errores.slice(0, 12), otra: () => vf(m) });
    }
  }

  /* ---------- 3) Uní las parejas ---------- */
  function parejas(m) {
    limpiar();
    const ids = barajar(idsDe(m, filtroU).filter(c => m.conceptos[c].r));
    const RONDAS = 3, N = 5;
    let ronda = 0, errores = 0, t0 = Date.now(), total = 0;
    function pintarRonda() {
      const grupo = ids.slice(ronda * N, ronda * N + N);
      if (grupo.length < 2) return terminar();
      const izq = barajar(grupo), der = barajar(grupo);
      let sel = null, hechos = 0;
      P().innerHTML = `<section class="juego-pant">${cabJuego(m, '🔗 Uní las parejas')}
        <div class="marcador"><span>Ronda ${ronda + 1}/${RONDAS}</span><span class="crono">0 s</span><span>❌ ${errores}</span></div>
        <div class="parejas"><div class="col">${izq.map(c => `<button class="par izq" data-c="${c}">${esc(m.conceptos[c].t)}</button>`).join('')}</div>
        <div class="col">${der.map(c => `<button class="par der" data-c="${c}">${esc(corto(enmascarar(m.conceptos[c], sinTags(m.conceptos[c].r)), 150))}</button>`).join('')}</div></div></section>`;
      timers.push(setInterval(() => { const el = P().querySelector('.crono'); if (el) el.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; }, 500));
      P().querySelectorAll('.par').forEach(b => b.onclick = () => {
        if (b.classList.contains('hecho')) return;
        SFX.click();
        if (!sel || sel.classList.contains(b.classList.contains('izq') ? 'izq' : 'der')) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
        if (sel.dataset.c === b.dataset.c) {
          [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('hecho'); });
          SFX.ok(hechos); flotante('✓', b, 'pts'); hechos++; contar(m.id, { ok: 1 });
          if (hechos === grupo.length) { confeti(60, innerWidth / 2, innerHeight / 2); ronda++; setTimeout(() => ronda < RONDAS ? (limpiar(), pintarRonda()) : terminar(), 700); }
        } else {
          errores++; SFX.mal(); sacudir(sel); sacudir(b); marcarRep(m, sel.dataset.c);
          P().querySelector('.marcador span:last-child').textContent = '❌ ' + errores;
          sel.classList.remove('sel');
        }
        sel = null;
      });
    }
    function terminar() {
      limpiar();
      const seg = Math.round((Date.now() - t0) / 1000);
      total = Math.max(50, 1500 - seg * 8 - errores * 60);
      pantallaFin(m, { titulo: '🔗 ¡Parejas completas!', puntos: total, juego: 'parejas', xp: total / 25, lineas: [`Tiempo: ${seg} s`, `Errores: ${errores}`], otra: () => parejas(m) });
    }
    pintarRonda();
  }

  /* ---------- 4) Ordená la secuencia ---------- */
  function orden(m) {
    limpiar();
    const todas = m.juegosData.secuencias.filter(x => !filtroU || x.u === filtroU);
    if (!todas.length) return vacio(m, 'No hay secuencias para esta unidad.');
    const sec = barajar(todas)[0];
    const items = barajar(sec.items.map((t, k) => ({ t, k })));
    let sig = 0, errores = 0;
    P().innerHTML = `<section class="juego-pant">${cabJuego(m, '🧩 Ordená la secuencia')}
      <div class="tarjeta-j"><div class="pq">${esc(sec.t)}</div><p class="nota">${esc(sec.ayuda || 'Tocá los elementos en el orden correcto.')}</p>
      <ol class="slots">${sec.items.map(() => '<li class="slot"></li>').join('')}</ol>
      <div class="piezas">${items.map(x => `<button class="pieza" data-k="${x.k}">${esc(x.t)}</button>`).join('')}</div>
      <div class="fb-j" hidden></div></div>
      <div class="j-pie"><button class="btn grande" data-a="otra" hidden>Otra secuencia →</button></div></section>`;
    const slots = [...P().querySelectorAll('.slot')];
    P().querySelectorAll('.pieza').forEach(b => b.onclick = () => {
      if (+b.dataset.k === sig) {
        slots[sig].textContent = b.textContent; slots[sig].classList.add('lleno'); b.remove(); SFX.ok(sig); sig++;
        if (sig === sec.items.length) {
          const xp = Math.max(5, 25 - errores * 5);
          contar(m.id, { sec: 1, ok: 1 }); ganar(m.id, xp, P().querySelector('.slots'));
          confeti(errores ? 60 : 150);
          const fb = P().querySelector('.fb-j'); fb.hidden = false;
          fb.innerHTML = `<b class="ok">${errores ? '¡Completa!' : '¡Perfecta, sin errores!'}</b> ${sec.c ? `<a href="${ir('m', m.id, 'c', sec.c)}">Repasar: ${esc(m.conceptos[sec.c].t)}</a>` : ''}`;
          const o = P().querySelector('[data-a=otra]'); o.hidden = false; o.onclick = () => orden(m); o.focus();
        }
      } else { errores++; SFX.mal(); sacudir(b); if (sec.c) marcarRep(m, sec.c); }
    });
    U().teclado = e => { if (e.key === 'Enter' && !P().querySelector('[data-a=otra]').hidden) orden(m); };
  }

  /* ---------- 5) Clasificá ---------- */
  function clasif(m) {
    limpiar();
    const todas = m.juegosData.clasificar.filter(x => !filtroU || x.u === filtroU);
    if (!todas.length) return vacio(m, 'No hay juegos de clasificar para esta unidad.');
    const set = barajar(todas)[0];
    const items = barajar(set.items);
    let i = 0, ok = 0, racha = 0, errores = [];
    function pintar() {
      if (i >= items.length) return terminar();
      const [txt] = items[i];
      P().innerHTML = `<section class="juego-pant">${cabJuego(m, '🗂️ Clasificá')}
        <div class="marcador"><span>${i + 1}/${items.length}</span><span class="combo">${racha >= 3 ? '🔥 ' + racha : ''}</span><span class="pts">${ok}</span></div>
        <div class="pq centro">${esc(set.t)}</div>
        <div class="tarjeta-j clas-card" id="tj">${esc(txt)}</div>
        <div class="fb-j" hidden></div>
        <div class="bins">${set.cats.map((c, k) => `<button class="bin b${k}" data-k="${k}"><kbd>${k + 1}</kbd> ${esc(c)}</button>`).join('')}</div></section>`;
      let listo = false;
      const resp = k => {
        if (listo) return; listo = true;
        const [, bien, por] = items[i];
        const card = P().querySelector('#tj'), fb = P().querySelector('.fb-j');
        if (k === bien) { ok++; racha++; SFX.ok(racha); card.classList.add('vuela'); flotante('+1', card, 'pts'); contar(m.id, { ok: 1, maxCombo: racha }); setTimeout(() => { i++; pintar(); }, por ? 1100 : 450); if (por) { fb.hidden = false; fb.innerHTML = `<b class="ok">✔</b> ${esc(por)}`; } }
        else {
          racha = 0; SFX.mal(); sacudir(card); errores.push(txt); if (set.c) marcarRep(m, set.c);
          P().querySelectorAll('.bin')[bien].classList.add('correcta');
          fb.hidden = false; fb.innerHTML = `<b class="no">Era: ${esc(set.cats[bien])}.</b> ${esc(por || '')} <button class="btn" data-a="sig">Seguir →</button>`;
          fb.querySelector('[data-a=sig]').onclick = () => { i++; pintar(); }; fb.querySelector('[data-a=sig]').focus();
        }
      };
      P().querySelectorAll('.bin').forEach(b => b.onclick = () => resp(+b.dataset.k));
      U().teclado = e => { const n = +e.key; if (n >= 1 && n <= set.cats.length) resp(n - 1); };
    }
    function terminar() {
      contar(m.id, { clas: 1 });
      const pct = Math.round(ok / items.length * 100);
      if (pct === 100) confeti(160);
      pantallaFin(m, { titulo: `🗂️ ${esc(set.t)}`, puntos: ok * 10 + (pct === 100 ? 50 : 0), juego: 'clasif', xp: ok * 2 + (pct === 100 ? 15 : 0),
        lineas: [`${ok} de ${items.length} bien (${pct}%)`, ...(errores.length ? ['Fallaste: ' + errores.map(esc).join(' · ')] : []), set.c ? `<a href="${ir('m', m.id, 'c', set.c)}">Repasar: ${esc(m.conceptos[set.c].t)}</a>` : ''].filter(Boolean), otra: () => clasif(m) });
    }
    pintar();
  }

  /* ---------- 6) Simulador de examen (preguntas de desarrollo) ---------- */
  function oral(m, rid) {
    limpiar();
    const uDeGuia = n => m.guiaItems.find(g => g.n === n)?.u;
    const lista = m.ramasItems.filter(x => !filtroU || (x.u || uDeGuia(x.g)) === filtroU);
    if (!lista.length) return vacio(m, 'Todavía no hay preguntas de desarrollo para esta unidad.');
    const s0 = st(m.id);
    // prioriza las que nunca hiciste o te salieron flojas
    const peso = x => s0.ramas[x.id] == null ? 3 : s0.ramas[x.id] < .8 ? 2 : .4;
    let rama = rid && m.ramasItems.find(x => x.id === rid);
    if (!rama) { const tot = lista.reduce((a, x) => a + peso(x), 0); let r = Math.random() * tot; rama = lista.find(x => (r -= peso(x)) <= 0) || lista[0]; }
    const g = m.guiaItems.find(x => x.n === rama.g);
    const previo = s0.ramas[rama.id];
    let seg = 0, cron = null;
    P().innerHTML = `<section class="juego-pant oral">${cabJuego(m, '🎤 Simulador de examen', `<span class="o-prog">${Object.values(s0.ramas).filter(x => x >= .8).length}/${m.ramasItems.length} dominadas</span>`)}
      <div class="tarjeta-j">
        ${g ? `<div class="o-rama">🌿 Rama de la pregunta ${g.n} de la guía: <i>${esc(g.q)}</i></div>` : ''}
        <div class="pq o-q">${rama.q}</div>
        ${previo != null ? `<div class="o-prev">Tu mejor resultado: ${Math.round(previo * 100)}%</div>` : ''}
        <div class="o-herr"><button class="btn sec" data-a="crono">⏱️ Cronometrar 3 min</button><span class="o-cron"></span></div>
        <textarea class="o-txt" placeholder="Escribí tu respuesta como en el examen (o respondela en voz alta)…"></textarea>
        <div class="u-acc"><button class="btn grande" data-a="ver">Ver respuesta modelo 👀</button><button class="btn sec" data-a="otra">Saltar →</button></div>
        <div class="o-resp" hidden></div></div></section>`;
    P().querySelector('[data-a=otra]').onclick = () => { location.hash = ir('m', m.id, 'arcade', 'oral'); oral(m); };
    P().querySelector('[data-a=crono]').onclick = e => {
      if (cron) return; e.target.disabled = true; seg = 180;
      cron = setInterval(() => { seg--; const el = P().querySelector('.o-cron'); if (!el) return; el.textContent = `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}`; el.classList.toggle('apuro', seg <= 30); if (seg <= 0) { clearInterval(cron); el.textContent = '¡Tiempo!'; SFX.mal(); } }, 1000);
      timers.push(cron);
    };
    P().querySelector('[data-a=ver]').onclick = ver;
    function ver() {
      limpiar();
      const box = P().querySelector('.o-resp'); box.hidden = false;
      P().querySelector('[data-a=ver]').hidden = true;
      box.innerHTML = `<h3>Respuesta modelo</h3>${rama.r ? `<div class="desarrollo">${rama.r}</div>` : ''}
        <p class="nota">Marcá lo que <b>sí incluiste</b> en tu respuesta:</p>
        <div class="checks">${rama.pts.map((p, k) => `<label class="chk"><input type="checkbox" data-k="${k}"><span>${p}</span></label>`).join('')}</div>
        ${(rama.c || []).length ? `<div class="chips">${rama.c.filter(x => m.conceptos[x]).map(x => `<a class="chip" href="${ir('m', m.id, 'c', x)}" target="_blank">${esc(m.conceptos[x].t)}</a>`).join('')}</div>` : ''}
        <div class="u-acc"><button class="btn grande" data-a="calif">Calificarme ✔</button></div>`;
      box.querySelectorAll('.chk input').forEach(c => c.onchange = () => { SFX.click(); c.closest('.chk').classList.toggle('on', c.checked); });
      box.querySelector('[data-a=calif]').onclick = calificar;
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function calificar() {
      const marcadas = P().querySelectorAll('.chk input:checked').length, pct = marcadas / rama.pts.length;
      const s = st(m.id); const antes = s.ramas[rama.id];
      s.ramas[rama.id] = Math.max(antes || 0, pct); guardar(m.id, s);
      if (pct >= .8 && !(antes >= .8)) contar(m.id, { oral: 1 });
      if (pct < .5) (rama.c || []).forEach(x => marcarRep(m, x));
      ganar(m.id, Math.round(pct * 30) + 2, P().querySelector('[data-a=calif]'));
      const nota = pct >= .9 ? ['🏆', '¡Respuesta de 10!'] : pct >= .7 ? ['💪', '¡Muy buena! Pulí los detalles que faltaron.'] : pct >= .4 ? ['📚', 'Vas bien, pero faltan ideas clave. Repasá los conceptos de abajo.'] : ['🔁', 'Conviene volver a la teoría de este tema.'];
      if (pct >= .7) { SFX.fin(); confeti(pct >= .9 ? 160 : 70); } else SFX.click();
      const box = P().querySelector('.o-resp .u-acc');
      box.innerHTML = `<div class="o-nota"><span>${nota[0]}</span><b>${Math.round(pct * 100)}%</b><small>${nota[1]}</small></div>
        <button class="btn grande" data-a="otra2">Otra pregunta →</button>`;
      box.querySelector('[data-a=otra2]').onclick = () => { location.hash = ir('m', m.id, 'arcade', 'oral'); oral(m); };
    }
  }

  function vacio(m, txt) { P().innerHTML = `<section class="juego-pant">${cabJuego(m, 'Arcade')}<div class="vacio">${txt}</div><p><a class="btn" href="${ir('m', m.id, 'arcade')}">Volver</a></p></section>`; }

  /* ---------------- integración con el motor ---------------- */
  window.Juego = {
    evento(tipo, mid) {
      if (tipo === 'se') { contar(mid, { se: 1 }); ganar(mid, 5); }
      if (tipo === 'quiz-ok') { contar(mid, { ok: 1 }); ganar(mid, 5); }
    }
  };
  App.extender({ modos: [['arcade', '🎮 Arcade', 'modo-arcade']], vistas: { arcade: vistaArcade } });
  window.addEventListener('load', () => setTimeout(pintarHUD, 300));
})();
