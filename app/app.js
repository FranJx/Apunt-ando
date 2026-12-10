/* =========================================================================
   Materias Finales — motor de la página de estudio
   Genérico: no sabe nada de ninguna materia. Cada materia registra sus datos
   con MATERIA('<id>') desde su carpeta "_estudio".
   ========================================================================= */
(function () {
  'use strict';

  const materias = {};      // id -> objeto materia
  let registroLista = [];   // [{id, carpeta, datos}]

  /* ---------------- utilidades ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const sinTags = s => String(s ?? '').replace(/<[^>]+>/g, ' ');
  const barajar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const h = (strings, ...vals) => strings.reduce((acc, s, i) => acc + s + (i < vals.length ? (Array.isArray(vals[i]) ? vals[i].join('') : (vals[i] ?? '')) : ''), '');

  /* ---------------- constructor de materias (lo usan los archivos de datos) ---------------- */
  function crearMateria(id) {
    const m = {
      id, nombre: id, corto: id, carpeta: '', fuentes: {}, descripcion: '', herramientas: [],
      unidades: [], conceptos: {}, orden: [], preguntas: [], guiaItems: [], ejercicios: [], ramasItems: [], juegosData: { secuencias: [], clasificar: [] },
      info(o) { Object.assign(this, o); return this; },
      unidad(u) { u.temas = u.temas || []; this.unidades.push(u); return this; },
      c(o) {
        if (this.conceptos[o.id]) console.warn('Concepto duplicado:', o.id);
        this.conceptos[o.id] = Object.assign({ q: [], k: [], rel: [] }, o);
        return this;
      },
      quiz(arr) { this.preguntas.push(...arr); return this; },
      guia(arr) { this.guiaItems.push(...arr); return this; },
      practica(arr) { this.ejercicios.push(...arr); return this; },
      ramas(arr) { this.ramasItems.push(...arr); return this; },
      juegos(o) { ['secuencias', 'clasificar'].forEach(k => this.juegosData[k].push(...(o[k] || []))); return this; }
    };
    return m;
  }
  window.MATERIA = function (id) {
    if (!materias[id]) materias[id] = crearMateria(id);
    return materias[id];
  };

  /* ---------------- estado (localStorage) ---------------- */
  const clave = id => 'mf-estado-' + id;
  function estado(mid) {
    try { return JSON.parse(localStorage.getItem(clave(mid))) || {}; } catch (e) { return {}; }
  }
  function marcar(mid, cid, val) {
    const e = estado(mid);
    if (!val || e[cid] === val) delete e[cid]; else { if (val === 'se') window.Juego?.evento('se', mid); e[cid] = val; }
    localStorage.setItem(clave(mid), JSON.stringify(e));
  }

  /* ---------------- carga de datos ---------------- */
  function cargarScript(src) {
    return new Promise(res => {
      const s = document.createElement('script');
      s.src = src; s.onload = () => res(true);
      s.onerror = () => { console.error('No se pudo cargar', src); res(false); };
      document.body.appendChild(s);
    });
  }

  async function cargarTodo() {
    for (const r of registroLista) {
      const m = window.MATERIA(r.id);
      m.carpeta = r.carpeta;
      for (const f of r.datos) await cargarScript(encodeURI(r.carpeta + '/_estudio/' + f));
      prepararMateria(m);
      // Publicada sin PDFs (p. ej. en GitHub Pages): las citas quedan como texto, sin link roto.
      const f0 = Object.values(m.fuentes)[0];
      if (f0 && /^https?:/.test(location.protocol)) {
        try { const r = await fetch(encodeURI(m.carpeta + '/' + f0.archivo), { method: 'HEAD' }); m.sinPdf = !r.ok; } catch (e) { m.sinPdf = true; }
      }
    }
  }

  // Calcula ubicación de cada concepto, orden lineal y referencias cruzadas.
  function prepararMateria(m) {
    m.orden = [];
    const visto = new Set();
    m.unidades.forEach(u => u.temas.forEach((t, ti) => {
      t.id = t.id || (u.id + '-t' + (ti + 1));
      t.items = t.items.filter(cid => {
        if (!m.conceptos[cid]) { console.warn('[' + m.id + '] Concepto inexistente en el temario:', cid); return false; }
        return true;
      });
      t.items.forEach(cid => {
        const c = m.conceptos[cid];
        c.ubic = c.ubic || [];
        c.ubic.push({ u, t });
        if (!visto.has(cid)) { visto.add(cid); m.orden.push(cid); }
      });
    }));
    Object.values(m.conceptos).forEach(c => {
      if (!visto.has(c.id)) console.warn('[' + m.id + '] Concepto fuera del temario:', c.id);
      c.rel = (c.rel || []).filter(r => { if (!m.conceptos[r]) { console.warn('[' + m.id + '] Relacionado inexistente:', c.id, '→', r); return false; } return true; });
      c.citadoPor = [];
    });
    Object.values(m.conceptos).forEach(c => c.rel.forEach(r => { if (!m.conceptos[r].rel.includes(c.id)) m.conceptos[r].citadoPor.push(c.id); }));
    m.preguntas.forEach(p => { if (p.c && !m.conceptos[p.c]) console.warn('[' + m.id + '] Quiz → concepto inexistente:', p.c); });
    m.guiaItems.forEach(g => (g.c || []).forEach(x => { if (!m.conceptos[x]) console.warn('[' + m.id + '] Guía → concepto inexistente:', x); }));
    m.ejercicios.forEach(g => (g.c || []).forEach(x => { if (!m.conceptos[x]) console.warn('[' + m.id + '] Práctica → concepto inexistente:', x); }));
    m.ramasItems.forEach((g, i) => { g.id = g.id || 'r' + (i + 1); (g.c || []).forEach(x => { if (!m.conceptos[x]) console.warn('[' + m.id + '] Rama → concepto inexistente:', x); }); });
    [...m.juegosData.secuencias, ...m.juegosData.clasificar].forEach(j => { if (j.c && !m.conceptos[j.c]) console.warn('[' + m.id + '] Juego → concepto inexistente:', j.c); });
  }

  const unidadDe = (m, cid) => (m.conceptos[cid].ubic || [])[0]?.u;

  /* ---------------- enlaces a la fuente original ---------------- */
  function urlFuente(m, codigo, pag) {
    const f = m.fuentes[codigo];
    if (!f) return null;
    return encodeURI(m.carpeta + '/' + f.archivo) + (pag ? '#page=' + pag : '');
  }
  function etiquetaFuente(m, codigo, pag) {
    const f = m.fuentes[codigo];
    const n = f ? f.nombre : codigo;
    return n + (pag ? ' · diap. ' + pag : '');
  }
  function linkFuente(m, codigo, pag) {
    const u = m.sinPdf ? null : urlFuente(m, codigo, pag);
    const txt = esc(etiquetaFuente(m, codigo, pag));
    return u ? `<a class="fuente" href="${u}" target="_blank" rel="noopener" title="Abrir el PDF original en esa página">📄 ${txt} ↗</a>` : `<span class="fuente">📄 ${txt}</span>`;
  }

  /* ---------------- enrutador ---------------- */
  function ruta() {
    const partes = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    return partes.filter(Boolean);
  }
  const ir = (...p) => '#/' + p.map(encodeURIComponent).join('/');

  function render() {
    const r = ruta();
    cerrarResultados();
    if (r[0] !== 'm' || !materias[r[1]]) return vistaInicio();
    const m = materias[r[1]];
    const sub = r[2] || '';
    pintarTabs(m.id);
    pintarModos(m, sub);
    pintarLateral(m, r);
    const main = $('#principal');
    main.scrollTop = 0; window.scrollTo(0, 0);
    document.body.dataset.modo = sub;
    if (EXT.vistas[sub]) return EXT.vistas[sub](m, r);
    switch (sub) {
      case 'c': return vistaConcepto(m, r[3]);
      case 'u': return vistaUnidad(m, r[3]);
      case 'fichas': return vistaFichas(m);
      case 'quiz': return vistaQuiz(m);
      case 'guia': return vistaGuia(m);
      case 'practica': return vistaPractica(m);
      case 'glosario': return vistaGlosario(m);
      case 'fuentes': return vistaFuentes(m);
      default: return vistaMapa(m);
    }
  }

  /* ---------------- cabecera: pestañas y modos ---------------- */
  function pintarTabs(activa) {
    $('#tabs').innerHTML = registroLista.map(r => {
      const m = materias[r.id];
      return `<a class="tab ${r.id === activa ? 'activa' : ''}" href="${ir('m', r.id)}" title="${esc(m.nombre)}">${esc(m.corto)}</a>`;
    }).join('');
  }

  const MODOS = [
    ['', '🗺️ Mapa'], ['fichas', '🃏 Fichas'], ['quiz', '✅ Quiz'], ['guia', '❓ Guía de examen'],
    ['practica', '🧮 Práctica'], ['glosario', '🔤 Glosario'], ['fuentes', '📁 Fuentes']
  ];
  const EXT = { modos: [], vistas: {} };
  function pintarModos(m, sub) {
    const activo = ['c', 'u'].includes(sub) ? '' : sub;
    $('#modos').innerHTML = `<div class="modos-in">` + [...EXT.modos, ...MODOS].map(([k, t, cls]) =>
      `<a class="modo ${cls || ''} ${k === activo ? 'activo' : ''}" href="${k ? ir('m', m.id, k) : ir('m', m.id)}">${t}</a>`).join('') + `</div>`;
    $('#modos').hidden = false;
  }

  /* ---------------- barra lateral: árbol anidado ---------------- */
  function pintarLateral(m, r) {
    const est = estado(m.id);
    const actual = r[2] === 'c' ? r[3] : null;
    const uActual = r[2] === 'u' ? r[3] : (actual ? unidadDe(m, actual)?.id : null);
    let html = `<div class="lat-cab"><div class="lat-titulo">${esc(m.nombre)}</div>${barraProgreso(m, m.orden)}</div>`;
    m.unidades.forEach(u => {
      const ids = u.temas.flatMap(t => t.items);
      const abierta = u.id === uActual;
      html += `<details class="lat-u" ${abierta ? 'open' : ''}><summary><span class="lat-un">U${esc(u.n)}</span> ${esc(u.t)} ${miniProg(m, ids, est)}</summary>
        <a class="lat-leer" href="${ir('m', m.id, 'u', u.id)}">📖 Leer la unidad completa</a>`;
      u.temas.forEach(t => {
        const abiertoT = actual && t.items.includes(actual);
        html += `<details class="lat-t" ${abiertoT ? 'open' : ''}><summary>${esc(t.t)} ${miniProg(m, t.items, est)}</summary><ul>`;
        t.items.forEach(cid => {
          const c = m.conceptos[cid];
          html += `<li><a class="lat-c ${cid === actual ? 'actual' : ''}" href="${ir('m', m.id, 'c', cid)}"><i class="punto ${est[cid] || ''}"></i>${esc(c.t)}</a></li>`;
        });
        html += `</ul></details>`;
      });
      html += `</details>`;
    });
    html += `<div class="lat-ley"><i class="punto se"></i> Lo sé <i class="punto rep"></i> Repasar <i class="punto"></i> Sin ver</div>`;
    $('#lateral').innerHTML = html;
    $('#lateral').hidden = false;
    const act = $('.lat-c.actual');
    if (act) act.scrollIntoView({ block: 'center' });
  }
  function miniProg(m, ids, est) {
    const se = ids.filter(i => est[i] === 'se').length;
    return `<span class="mini">${se}/${ids.length}</span>`;
  }
  function barraProgreso(m, ids) {
    const est = estado(m.id);
    const se = ids.filter(i => est[i] === 'se').length, rep = ids.filter(i => est[i] === 'rep').length, n = ids.length || 1;
    return `<div class="prog" title="${se} sabidos · ${rep} para repasar · ${ids.length - se - rep} sin ver">
      <i class="p-se" style="width:${se / n * 100}%"></i><i class="p-rep" style="width:${rep / n * 100}%"></i></div>
      <div class="prog-txt">${se} de ${ids.length} sabidos${rep ? ` · ${rep} para repasar` : ''}</div>`;
  }

  /* ---------------- vista: inicio (todas las materias) ---------------- */
  function vistaInicio() {
    pintarTabs(null);
    $('#modos').hidden = true;
    $('#lateral').hidden = true;
    $('#principal').innerHTML = h`<section class="inicio">
      <h1>Materias Finales</h1>
      <p class="lead">Elegí una materia para estudiar. Cada una tiene su teoría organizada por unidades, fichas de repaso, quiz, la guía de examen y las citas a los PDFs originales.</p>
      <div class="grilla">${registroLista.map(r => {
        const m = materias[r.id];
        return `<a class="tarjeta materia" href="${ir('m', m.id)}">
          <div class="tm-corto">${esc(m.corto)}</div><h2>${esc(m.nombre)}</h2>
          <p>${esc(m.descripcion)}</p>
          <div class="tm-datos">${m.unidades.length} unidades · ${m.orden.length} conceptos · ${m.preguntas.length} preguntas de quiz</div>
          ${barraProgreso(m, m.orden)}</a>`;
      })}</div>
      <details class="ayuda"><summary>¿Cómo agregar otra materia?</summary>
        <ol><li>Creá una carpeta con el nombre de la materia dentro de <b>Materias Finales</b> y poné ahí todos sus recursos (PDFs, apuntes, etc.).</li>
        <li>Pedile a Claude que genere la página de esa materia: va a crear la subcarpeta <code>_estudio</code> con los datos.</li>
        <li>La materia se registra en <code>materias.js</code> y aparece sola como una pestaña nueva.</li></ol>
      </details></section>`;
  }

  /* ---------------- vista: mapa de la materia ---------------- */
  function vistaMapa(m) {
    const est = estado(m.id);
    const repasar = m.orden.filter(c => est[c] === 'rep');
    $('#principal').innerHTML = h`<section>
      <h1>${esc(m.nombre)}</h1>
      <p class="lead">${m.descripcion}</p>
      <div class="caja-prog">${barraProgreso(m, m.orden)}</div>
      ${repasar.length ? `<div class="aviso"><b>Para repasar (${repasar.length}):</b> ${repasar.map(c => chip(m, c)).join(' ')}</div>` : ''}
      <div class="mapa">${m.unidades.map(u => {
        const ids = u.temas.flatMap(t => t.items);
        return `<article class="tarjeta unidad">
          <div class="u-cab"><span class="u-num">Unidad ${esc(u.n)}</span><h2>${esc(u.t)}</h2>${u.sub ? `<p class="u-sub">${esc(u.sub)}</p>` : ''}</div>
          ${barraProgreso(m, ids)}
          ${u.temas.map(t => `<div class="u-tema"><h3>${esc(t.t)}</h3><div class="chips">${t.items.map(c => chip(m, c)).join('')}</div></div>`).join('')}
          <div class="u-acc">
            <a class="btn" href="${ir('m', m.id, 'u', u.id)}">📖 Leer unidad</a>
            <a class="btn" href="${ir('m', m.id, 'c', ids[0])}">▶ Estudiar concepto por concepto</a>
            <a class="btn sec" href="${ir('m', m.id, 'fichas')}" data-u="${u.id}" data-modo="fichas">🃏 Fichas</a>
            <a class="btn sec" href="${ir('m', m.id, 'quiz')}" data-u="${u.id}" data-modo="quiz">✅ Quiz</a>
          </div>
          ${u.fuentes ? `<div class="u-fuentes">${u.fuentes.map(f => linkFuente(m, f)).join(' ')}</div>` : ''}
        </article>`;
      })}</div></section>`;
    // Botones que abren fichas/quiz filtrados por unidad
    $('#principal').querySelectorAll('[data-modo]').forEach(a => a.addEventListener('click', ev => {
      ev.preventDefault(); filtroUnidad = a.dataset.u; location.hash = ir('m', m.id, a.dataset.modo);
    }));
  }
  let filtroUnidad = '';

  function chip(m, cid) {
    const est = estado(m.id)[cid] || '';
    const c = m.conceptos[cid];
    return `<a class="chip ${est}" href="${ir('m', m.id, 'c', cid)}" title="${esc(c.r || '')}">${esc(c.t)}</a>`;
  }

  /* ---------------- vista: concepto ---------------- */
  function bloqueConcepto(m, c, compacto) {
    const est = estado(m.id)[c.id] || '';
    const ub = (c.ubic || []).map(x => `<a href="${ir('m', m.id, 'u', x.u.id)}">Unidad ${esc(x.u.n)}</a> › ${esc(x.t.t)}`).join(' · también en ');
    const tit = compacto ? `<h2 id="c-${c.id}"><a href="${ir('m', m.id, 'c', c.id)}">${esc(c.t)}</a></h2>` : `<h1>${esc(c.t)}</h1>`;
    return h`<article class="concepto ${compacto ? 'compacto' : ''}" data-cid="${c.id}">
      ${compacto ? '' : `<div class="miga">${ub}</div>`}
      <div class="c-cab">${tit}
        <div class="marcas">
          <button class="marca-btn se ${est === 'se' ? 'on' : ''}" data-m="se" title="Marcar como sabido">✔ Lo sé</button>
          <button class="marca-btn rep ${est === 'rep' ? 'on' : ''}" data-m="rep" title="Marcar para repasar">↻ Repasar</button>
        </div></div>
      ${c.a ? `<div class="autores">👤 ${esc(c.a)}</div>` : ''}
      ${c.r ? `<div class="resumen"><span class="et">En una frase</span>${c.r}</div>` : ''}
      ${c.d ? `<div class="desarrollo">${c.d}</div>` : ''}
      ${c.k.length ? `<div class="clave"><span class="et">Puntos clave para el final</span><ul>${c.k.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
      ${c.e ? `<div class="ejemplo"><span class="et">Ejemplo</span>${c.e}</div>` : ''}
      ${c.q.length ? `<div class="citas"><span class="et">Cita del material original</span>${c.q.map(([f, p, t]) =>
        `<blockquote>${t ? `<p>“${t}”</p>` : ''}<footer>${linkFuente(m, f, p)}</footer></blockquote>`).join('')}</div>` : ''}
      ${c.rel.length || c.citadoPor.length ? `<div class="rel"><span class="et">Conceptos relacionados</span><div class="chips">${[...c.rel, ...c.citadoPor].map(r => chip(m, r)).join('')}</div></div>` : ''}
    </article>`;
  }

  function enlazarMarcas(m, raiz) {
    raiz.querySelectorAll('.concepto').forEach(art => {
      art.querySelectorAll('.marca-btn').forEach(b => b.addEventListener('click', () => {
        marcar(m.id, art.dataset.cid, b.dataset.m);
        const e = estado(m.id)[art.dataset.cid] || '';
        art.querySelectorAll('.marca-btn').forEach(x => x.classList.toggle('on', x.dataset.m === e));
        pintarLateral(m, ruta());
      }));
    });
  }

  function vistaConcepto(m, cid) {
    const c = m.conceptos[cid];
    if (!c) { $('#principal').innerHTML = '<p>No encontré ese concepto.</p>'; return; }
    const i = m.orden.indexOf(cid);
    const prev = m.orden[i - 1], next = m.orden[i + 1];
    const enGuia = m.guiaItems.filter(g => (g.c || []).includes(cid));
    const enQuiz = m.preguntas.filter(p => p.c === cid);
    const enPract = m.ejercicios.filter(p => (p.c || []).includes(cid));
    $('#principal').innerHTML = bloqueConcepto(m, c, false) + h`
      ${enGuia.length || enPract.length ? `<div class="vinculos">
        ${enGuia.length ? `<div><span class="et">Preguntas de la guía de examen que lo piden</span><ul>${enGuia.map(g => `<li><a href="${ir('m', m.id, 'guia')}" data-g="${g.n}">${esc(g.n)}) ${esc(g.q)}</a></li>`).join('')}</ul></div>` : ''}
        ${enPract.length ? `<div><span class="et">Ejercicios de práctica relacionados</span><ul>${enPract.map(p => `<li><a href="${ir('m', m.id, 'practica')}">${esc(p.tp ? p.tp + ' · ' : '')}${esc(p.t)}</a></li>`).join('')}</ul></div>` : ''}
      </div>` : ''}
      ${enQuiz.length ? `<details class="miniquiz"><summary>✅ Autoevaluación rápida (${enQuiz.length})</summary>${enQuiz.map((p, k) => preguntaHTML(m, p, 'mq' + k)).join('')}</details>` : ''}
      <nav class="pasos">
        ${prev ? `<a class="btn sec" href="${ir('m', m.id, 'c', prev)}">← ${esc(m.conceptos[prev].t)}</a>` : '<span></span>'}
        ${next ? `<a class="btn" href="${ir('m', m.id, 'c', next)}">${esc(m.conceptos[next].t)} →</a>` : ''}
      </nav>`;
    enlazarMarcas(m, $('#principal'));
    enlazarPreguntasSueltas(m, $('#principal'));
    $('#principal').querySelectorAll('[data-g]').forEach(a => a.addEventListener('click', () => { guiaAbrir = a.dataset.g; }));
  }

  /* ---------------- vista: unidad completa (lectura corrida) ---------------- */
  function vistaUnidad(m, uid) {
    const u = m.unidades.find(x => x.id === uid);
    if (!u) return vistaMapa(m);
    const indice = u.temas.map(t => `<li><b>${esc(t.t)}</b><ul>${t.items.map(c => `<li><a href="#" data-salto="c-${c}">${esc(m.conceptos[c].t)}</a></li>`).join('')}</ul></li>`).join('');
    $('#principal').innerHTML = h`<section class="lectura">
      <div class="miga"><a href="${ir('m', m.id)}">Mapa</a> › Unidad ${esc(u.n)}</div>
      <h1>Unidad ${esc(u.n)} · ${esc(u.t)}</h1>
      ${u.sub ? `<p class="lead">${esc(u.sub)}</p>` : ''}
      ${u.intro ? `<div class="desarrollo">${u.intro}</div>` : ''}
      ${u.fuentes ? `<div class="u-fuentes">${u.fuentes.map(f => linkFuente(m, f)).join(' ')}</div>` : ''}
      <details class="indice" open><summary>Índice de la unidad</summary><ol>${indice}</ol></details>
      ${u.temas.map(t => `<h2 class="tema-tit">${esc(t.t)}</h2>` + t.items.map(c => bloqueConcepto(m, m.conceptos[c], true)).join('')).join('')}
    </section>`;
    enlazarMarcas(m, $('#principal'));
    $('#principal').querySelectorAll('[data-salto]').forEach(a => a.addEventListener('click', ev => {
      ev.preventDefault(); document.getElementById(a.dataset.salto)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
  }

  /* ---------------- selector de unidad reutilizable ---------------- */
  function selUnidad(m, val) {
    return `<select class="sel-u"><option value="">Todas las unidades</option>${m.unidades.map(u => `<option value="${u.id}" ${u.id === val ? 'selected' : ''}>Unidad ${esc(u.n)} · ${esc(u.t)}</option>`).join('')}</select>`;
  }
  const idsUnidad = (m, uid) => uid ? [...new Set(m.unidades.find(u => u.id === uid).temas.flatMap(t => t.items))] : m.orden;

  /* ---------------- vista: fichas (flashcards) ---------------- */
  function vistaFichas(m) {
    let uid = filtroUnidad; filtroUnidad = '';
    let filtro = 'todas', mazo = [], i = 0, girada = false;
    const P = $('#principal');
    function armar() {
      const est = estado(m.id);
      mazo = barajar(idsUnidad(m, uid).filter(c => filtro === 'todas' || (filtro === 'rep' ? est[c] === 'rep' : est[c] !== 'se')));
      i = 0; girada = false; pintar();
    }
    function pintar() {
      const est = estado(m.id);
      const cab = `<h1>🃏 Fichas de repaso</h1>
        <div class="filtros">${selUnidad(m, uid)}
          <select class="sel-f"><option value="todas">Todas</option><option value="nose" ${filtro === 'nose' ? 'selected' : ''}>Las que todavía no sé</option><option value="rep" ${filtro === 'rep' ? 'selected' : ''}>Solo "Repasar"</option></select>
          <button class="btn sec" data-a="mezclar">🔀 Mezclar</button></div>
        <p class="ayuda-tec">Tocá la ficha o apretá <kbd>espacio</kbd> para darla vuelta · <kbd>←</kbd> <kbd>→</kbd> para moverte · <kbd>S</kbd> lo sé · <kbd>R</kbd> repasar</p>`;
      if (!mazo.length) { P.innerHTML = cab + `<div class="vacio">No hay fichas con ese filtro. 🎉</div>`; return enlazar(); }
      const c = m.conceptos[mazo[i]];
      const u = unidadDe(m, c.id);
      P.innerHTML = cab + h`<div class="ficha-cont">
        <div class="ficha ${girada ? 'girada' : ''}" tabindex="0">
          <div class="cara frente"><div class="f-u">Unidad ${esc(u?.n)} · ${esc(c.ubic?.[0]?.t.t)}</div><div class="f-t">${esc(c.t)}</div><div class="f-hint">¿Qué es? ¿Qué sabés decir? — tocá para ver</div></div>
          <div class="cara dorso"><div class="f-t2">${esc(c.t)}</div><div class="f-r">${c.r || ''}</div>${c.k.length ? `<ul>${c.k.slice(0, 6).map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>
        </div>
        <div class="ficha-nav">
          <button class="btn sec" data-a="prev">←</button>
          <span class="cont">${i + 1} / ${mazo.length}</span>
          <button class="btn sec" data-a="next">→</button>
        </div>
        <div class="ficha-acc">
          <button class="marca-btn rep ${est[c.id] === 'rep' ? 'on' : ''}" data-a="rep">↻ Repasar</button>
          <a class="btn sec" href="${ir('m', m.id, 'c', c.id)}">Ver concepto completo</a>
          <button class="marca-btn se ${est[c.id] === 'se' ? 'on' : ''}" data-a="se">✔ Lo sé</button>
        </div></div>`;
      enlazar();
    }
    function accion(a) {
      if (a === 'prev') { i = (i - 1 + mazo.length) % mazo.length; girada = false; }
      else if (a === 'next') { i = (i + 1) % mazo.length; girada = false; }
      else if (a === 'girar') girada = !girada;
      else if (a === 'mezclar') return armar();
      else if (a === 'se' || a === 'rep') {
        const e = estado(m.id)[mazo[i]];
        if (e !== a) marcar(m.id, mazo[i], a);
        pintarLateral(m, ruta());
        i = (i + 1) % mazo.length; girada = false;
      }
      pintar();
    }
    function enlazar() {
      P.querySelector('.sel-u').onchange = e => { uid = e.target.value; armar(); };
      P.querySelector('.sel-f').onchange = e => { filtro = e.target.value; armar(); };
      P.querySelectorAll('[data-a]').forEach(b => b.onclick = () => accion(b.dataset.a));
      const f = P.querySelector('.ficha'); if (f) f.onclick = () => accion('girar');
    }
    teclado = ev => {
      if (/input|select|textarea/i.test(ev.target.tagName)) return;
      const k = ev.key.toLowerCase();
      if (k === ' ') { ev.preventDefault(); accion('girar'); }
      else if (k === 'arrowright') accion('next');
      else if (k === 'arrowleft') accion('prev');
      else if (k === 's') accion('se');
      else if (k === 'r') accion('rep');
    };
    armar();
  }
  let teclado = null;

  /* ---------------- preguntas (quiz) ---------------- */
  // Pregunta suelta con corrección inmediata (para autoevaluación dentro de un concepto)
  function preguntaHTML(m, p, uidp) {
    const ops = p.o.map((t, k) => ({ t, ok: k === p.a }));
    return `<div class="preg" data-id="${uidp}"><p class="pq">${p.q}</p><div class="ops">${barajar(ops).map(o =>
      `<button class="op" data-ok="${o.ok ? 1 : 0}">${o.t}</button>`).join('')}</div><div class="fb" hidden>${p.x || ''}</div></div>`;
  }
  function enlazarPreguntasSueltas(m, raiz) {
    raiz.querySelectorAll('.preg').forEach(pr => pr.querySelectorAll('.op').forEach(b => b.addEventListener('click', () => {
      if (pr.classList.contains('resp')) return;
      pr.classList.add('resp');
      pr.querySelectorAll('.op').forEach(x => x.classList.add(x.dataset.ok === '1' ? 'bien' : (x === b ? 'mal' : 'nada')));
      pr.querySelector('.fb').hidden = false;
    })));
  }

  // Preguntas auto-generadas: "¿A qué concepto corresponde esta definición?"
  function preguntasDefinicion(m, ids) {
    const pool = ids.filter(c => m.conceptos[c].r);
    return pool.map(cid => {
      const c = m.conceptos[cid];
      const u = unidadDe(m, cid);
      const mismos = m.unidades.find(x => x === u).temas.flatMap(t => t.items).filter(x => x !== cid && m.conceptos[x].r);
      const otros = barajar(mismos.length >= 3 ? mismos : m.orden.filter(x => x !== cid)).slice(0, 3);
      const textoR = sinTags(c.r).replace(new RegExp(c.t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '____');
      return { q: `¿A qué concepto corresponde esta descripción?<br><i>“${esc(textoR.trim())}”</i>`, o: [c.t, ...otros.map(x => m.conceptos[x].t)], a: 0, c: cid, x: '', auto: true };
    });
  }

  function vistaQuiz(m) {
    let uid = filtroUnidad; filtroUnidad = '';
    let tipo = 'mezcla', cant = 15;
    const P = $('#principal');
    let preguntas = [], i = 0, puntos = 0, errores = [];
    function setup() {
      P.innerHTML = h`<h1>✅ Quiz de autoevaluación</h1>
        <p class="lead">Elegí qué querés practicar. Las preguntas que respondas mal se marcan solas como <b>Repasar</b>.</p>
        <div class="filtros">${selUnidad(m, uid)}
          <select class="sel-tipo"><option value="mezcla">Mezcla</option><option value="banco" ${tipo === 'banco' ? 'selected' : ''}>Preguntas de examen</option><option value="def" ${tipo === 'def' ? 'selected' : ''}>Definición → concepto</option></select>
          <select class="sel-cant">${[10, 15, 25, 50, 999].map(n => `<option value="${n}" ${n === cant ? 'selected' : ''}>${n === 999 ? 'Todas' : n + ' preguntas'}</option>`).join('')}</select>
          <button class="btn" data-a="empezar">Empezar ▶</button></div>
        <p class="nota">Banco: ${m.preguntas.length} preguntas de opción múltiple escritas a partir del material · más ${m.orden.length} preguntas de definición generadas de los conceptos.</p>`;
      P.querySelector('.sel-u').onchange = e => uid = e.target.value;
      P.querySelector('.sel-tipo').onchange = e => tipo = e.target.value;
      P.querySelector('.sel-cant').onchange = e => cant = +e.target.value;
      P.querySelector('[data-a=empezar]').onclick = empezar;
    }
    function empezar() {
      const ids = new Set(idsUnidad(m, uid));
      const banco = m.preguntas.filter(p => !uid || p.u === uid || (p.c && ids.has(p.c)));
      const defs = preguntasDefinicion(m, [...ids]);
      let pool = tipo === 'banco' ? banco : tipo === 'def' ? defs : [...banco, ...barajar(defs).slice(0, Math.ceil(banco.length / 2))];
      preguntas = barajar(pool).slice(0, cant); i = 0; puntos = 0; errores = [];
      if (!preguntas.length) { P.innerHTML += '<div class="vacio">No hay preguntas con ese filtro.</div>'; return; }
      pregunta();
    }
    function pregunta() {
      const p = preguntas[i];
      const ops = barajar(p.o.map((t, k) => ({ t, ok: k === p.a })));
      P.innerHTML = h`<div class="quiz-cab"><span>Pregunta ${i + 1} de ${preguntas.length}</span><span>Puntaje: ${puntos}</span></div>
        <div class="prog"><i class="p-se" style="width:${i / preguntas.length * 100}%"></i></div>
        <div class="preg grande"><p class="pq">${p.q}</p><div class="ops">${ops.map((o, k) => `<button class="op" data-k="${k}">${p.auto ? esc(o.t) : o.t}</button>`).join('')}</div>
        <div class="fb" hidden></div></div>
        <div class="quiz-pie"><button class="btn" data-a="sig" hidden>${i + 1 < preguntas.length ? 'Siguiente →' : 'Ver resultado'}</button></div>`;
      P.querySelectorAll('.op').forEach(b => b.onclick = () => {
        if (P.querySelector('.preg').classList.contains('resp')) return;
        P.querySelector('.preg').classList.add('resp');
        const ok = ops[+b.dataset.k].ok;
        P.querySelectorAll('.op').forEach((x, k) => x.classList.add(ops[k].ok ? 'bien' : (x === b ? 'mal' : 'nada')));
        if (ok) { puntos++; window.Juego?.evento('quiz-ok', m.id); } else { errores.push(p); if (p.c) { const e = estado(m.id); if (e[p.c] !== 'rep') marcar(m.id, p.c, 'rep'); } }
        const fb = P.querySelector('.fb');
        fb.innerHTML = (ok ? '<b class="ok">¡Correcto!</b> ' : '<b class="no">Incorrecto.</b> ') + (p.x || '') + (p.c ? ` <a href="${ir('m', m.id, 'c', p.c)}" target="_self">Ver: ${esc(m.conceptos[p.c].t)}</a>` : '');
        fb.hidden = false;
        P.querySelector('[data-a=sig]').hidden = false;
        P.querySelector('[data-a=sig]').focus();
      });
      P.querySelector('[data-a=sig]').onclick = () => { i++; i < preguntas.length ? pregunta() : fin(); };
    }
    function fin() {
      pintarLateral(m, ruta());
      const pct = Math.round(puntos / preguntas.length * 100);
      P.innerHTML = h`<h1>Resultado: ${puntos} / ${preguntas.length} (${pct}%)</h1>
        <p class="lead">${pct >= 80 ? '¡Muy bien! Estás para el final en estos temas.' : pct >= 60 ? 'Vas bien; repasá los conceptos que fallaste.' : 'Conviene volver a la teoría de estos temas antes de seguir.'}</p>
        ${errores.length ? `<h2>Para revisar</h2><ul class="errores">${errores.map(p => `<li><div>${p.q}</div><div class="ok">✔ ${p.auto ? esc(p.o[p.a]) : p.o[p.a]}</div>${p.c ? `<a href="${ir('m', m.id, 'c', p.c)}">→ ${esc(m.conceptos[p.c].t)}</a>` : ''}</li>`).join('')}</ul>` : ''}
        <div class="u-acc"><button class="btn" data-a="otra">Otro quiz</button><a class="btn sec" href="${ir('m', m.id, 'fichas')}">Ir a fichas</a></div>`;
      P.querySelector('[data-a=otra]').onclick = setup;
    }
    setup();
  }

  /* ---------------- vista: guía de examen ---------------- */
  let guiaAbrir = null;
  function vistaGuia(m) {
    let uid = '';
    const P = $('#principal');
    function pintar() {
      const items = m.guiaItems.filter(g => !uid || g.u === uid);
      P.innerHTML = h`<h1>❓ Guía orientativa de examen</h1>
        <p class="lead">Las preguntas oficiales de la cátedra (${linkFuente(m, 'GUIA')}). Pensá tu respuesta en voz alta y después abrí la respuesta armada con los conceptos del material.</p>
        <div class="filtros">${selUnidad(m, uid)}<button class="btn sec" data-a="abrir">Abrir todas</button><button class="btn sec" data-a="cerrar">Cerrar todas</button></div>
        <div class="guia">${items.map(g => `<details class="g-item" id="g-${g.n}"><summary><span class="g-n">${esc(g.n)}</span>${esc(g.q)}</summary>
          <div class="g-resp">${g.r ? `<div class="desarrollo">${g.r}</div>` : ''}
          ${(() => { const rs = m.ramasItems.filter(x => x.g === g.n); return rs.length ? `<div class="g-ramas"><span class="et">🌿 Así puede aparecer desarrollada en el examen</span><ol>${rs.map(x => `<li><a href="${ir('m', m.id, 'arcade', 'oral', x.id)}">${x.q}</a></li>`).join('')}</ol></div>` : ''; })()}
          ${(g.c || []).filter(x => m.conceptos[x]).map(x => { const c = m.conceptos[x]; return `<div class="g-con"><a href="${ir('m', m.id, 'c', x)}"><b>${esc(c.t)}</b></a> — ${c.r || ''}${c.k.length ? `<ul>${c.k.map(k => `<li>${k}</li>`).join('')}</ul>` : ''}</div>`; }).join('')}
          </div></details>`)}</div>`;
      P.querySelector('.sel-u').onchange = e => { uid = e.target.value; pintar(); };
      P.querySelector('[data-a=abrir]').onclick = () => P.querySelectorAll('.g-item').forEach(d => d.open = true);
      P.querySelector('[data-a=cerrar]').onclick = () => P.querySelectorAll('.g-item').forEach(d => d.open = false);
      if (guiaAbrir) { const d = document.getElementById('g-' + guiaAbrir); if (d) { d.open = true; d.scrollIntoView({ block: 'start' }); } guiaAbrir = null; }
    }
    pintar();
  }

  /* ---------------- vista: práctica ---------------- */
  function vistaPractica(m) {
    let uid = '';
    const P = $('#principal');
    function pintar() {
      const items = m.ejercicios.filter(g => !uid || g.u === uid);
      P.innerHTML = h`<h1>🧮 Práctica</h1>
        <p class="lead">Ejercicios tipo de los trabajos prácticos, con la resolución oculta. Intentalos primero y después compará.</p>
        ${m.herramientas.length ? `<h2>Calculadoras</h2><div class="herr">${m.herramientas.map(herramienta).join('')}</div>` : ''}
        <h2>Ejercicios</h2>
        <div class="filtros">${selUnidad(m, uid)}</div>
        ${items.map(e => `<article class="ejer"><div class="ej-cab"><h3>${esc(e.t)}</h3>${e.tp ? `<span class="tag">${esc(e.tp)}</span>` : ''}</div>
          <div class="ej-enun">${e.enun}</div>
          ${e.fuente ? `<div class="ej-f">${linkFuente(m, e.fuente[0], e.fuente[1])}</div>` : ''}
          <details><summary>Ver resolución</summary><div class="ej-sol">${e.sol}</div>
          ${(e.c || []).length ? `<div class="chips">${e.c.map(x => chip(m, x)).join('')}</div>` : ''}</details></article>`).join('')}`;
      P.querySelector('.sel-u').onchange = e => { uid = e.target.value; pintar(); };
      enlazarHerramientas(P);
    }
    pintar();
  }

  const HERR = {
    pe: { t: 'Punto de equilibrio', html: `<label>Costos fijos <input data-v="cf" type="number" value="50000"></label>
      <label>Precio de venta unitario <input data-v="pv" type="number" value="20"></label>
      <label>Costo variable unitario <input data-v="cv" type="number" value="12"></label>`,
      calc: v => { const mc = v.pv - v.cv; if (mc <= 0) return 'El precio debe superar al costo variable (si no, nunca hay equilibrio).';
        const q = v.cf / mc; return `Margen de contribución unitario = ${v.pv} − ${v.cv} = <b>${fmt(mc)}</b><br>PE = CF / (PVU − CVU) = ${fmt(v.cf)} / ${fmt(mc)} = <b>${fmt(q)} unidades</b><br>PE en pesos = ${fmt(q)} × ${fmt(v.pv)} = <b>$${fmt(q * v.pv)}</b>`; } },
    aus: { t: 'KPI de ausentismo', html: `<label>Ausencias <input data-v="a" type="number" value="80"></label>
      <label>Jornadas planificadas <input data-v="j" type="number" value="1600"></label>
      <label>Meta máxima (%) <input data-v="m" type="number" value="5"></label>`,
      calc: v => { const p = v.a / v.j * 100; return `Ausentismo = ${fmt(v.a)} × 100 / ${fmt(v.j)} = <b>${fmt(p)}%</b> → ${p > v.m ? '<span class="no">supera</span>' : '<span class="ok">no supera</span>'} la meta de ${fmt(v.m)}%`; } },
    prod: { t: 'KPI de productividad y promedio', html: `<label>Unidades producidas / ventas totales <input data-v="u" type="number" value="20000"></label>
      <label>Empleados / días <input data-v="e" type="number" value="50"></label>
      <label>Meta <input data-v="m" type="number" value="400"></label>`,
      calc: v => { const p = v.u / v.e; return `Resultado = ${fmt(v.u)} / ${fmt(v.e)} = <b>${fmt(p)}</b> por empleado (o por día) → ${p < v.m ? '<span class="no">por debajo</span>' : '<span class="ok">en o sobre</span>'} la meta de ${fmt(v.m)}`; } },
    sroi: { t: 'SROI (retorno social)', html: `<label>Valor social generado ($) <input data-v="b" type="number" value="1800000"></label>
      <label>Inversión ($) <input data-v="i" type="number" value="1000000"></label>`,
      calc: v => { const s = v.b / v.i; return `SROI = ${fmt(v.b)} / ${fmt(v.i)} = <b>${fmt(s)}</b> → cada $1 invertido genera $${fmt(s)} de valor social`; } },
    var: { t: 'Variación % (ahorro / reducción)', html: `<label>Valor anterior <input data-v="a" type="number" value="10000"></label>
      <label>Valor actual <input data-v="b" type="number" value="8500"></label>`,
      calc: v => { const p = (v.a - v.b) / v.a * 100; return `Variación = (${fmt(v.a)} − ${fmt(v.b)}) / ${fmt(v.a)} × 100 = <b>${fmt(p)}%</b> ${p >= 0 ? 'de reducción' : 'de aumento'}`; } },
    pareto: { t: 'Diagrama de Pareto', html: `<label class="ancho">Categorías (una por línea: nombre, cantidad)
      <textarea data-v="txt" rows="5">Servicio a la habitación, 54
Demoras en registro, 12
Horario de la pileta, 4
Precios del minibar, 3
Varios, 2</textarea></label>`,
      calc: v => { const filas = String(v.txt).split('\n').map(l => l.split(',')).filter(x => x.length >= 2).map(([n, c]) => ({ n: n.trim(), c: +c })).filter(x => !isNaN(x.c)).sort((a, b) => b.c - a.c);
        const tot = filas.reduce((s, x) => s + x.c, 0); let ac = 0;
        return `<table class="tabla"><tr><th>Categoría</th><th>Frec.</th><th>%</th><th>% acum.</th><th></th></tr>${filas.map(x => { ac += x.c; const pa = ac / tot * 100; return `<tr class="${pa <= 80.0001 || ac === x.c ? 'vital' : ''}"><td>${esc(x.n)}</td><td>${x.c}</td><td>${fmt(x.c / tot * 100)}%</td><td>${fmt(pa)}%</td><td><i class="barra" style="width:${x.c / filas[0].c * 100}%"></i></td></tr>`; }).join('')}</table>
        <p>Las filas resaltadas son los "pocos vitales": concentrando el esfuerzo ahí se ataca la mayor parte del problema (regla 80/20).</p>`; } }
  };
  const fmt = n => (Math.round(n * 100) / 100).toLocaleString('es-AR');
  function herramienta(k) {
    const x = HERR[k]; if (!x) return '';
    return `<div class="calc" data-h="${k}"><h3>${x.t}</h3><div class="calc-in">${x.html}</div><div class="calc-out"></div></div>`;
  }
  function enlazarHerramientas(raiz) {
    raiz.querySelectorAll('.calc').forEach(box => {
      const x = HERR[box.dataset.h];
      const correr = () => {
        const v = {}; box.querySelectorAll('[data-v]').forEach(inp => v[inp.dataset.v] = inp.type === 'number' ? +inp.value : inp.value);
        box.querySelector('.calc-out').innerHTML = x.calc(v);
      };
      box.querySelectorAll('[data-v]').forEach(inp => inp.addEventListener('input', correr));
      correr();
    });
  }

  /* ---------------- vista: glosario ---------------- */
  function vistaGlosario(m) {
    const P = $('#principal');
    const lista = Object.values(m.conceptos).filter(c => c.ubic).sort((a, b) => a.t.localeCompare(b.t, 'es'));
    P.innerHTML = h`<h1>🔤 Glosario</h1><p class="lead">Todos los conceptos de la materia en orden alfabético, con su definición corta.</p>
      <input class="filtro-gl" type="search" placeholder="Filtrar glosario…">
      <dl class="glosario">${lista.map(c => `<div class="gl" data-t="${esc(norm(c.t + ' ' + sinTags(c.r)))}"><dt><a href="${ir('m', m.id, 'c', c.id)}">${esc(c.t)}</a> <span class="mini">U${esc(unidadDe(m, c.id)?.n)}</span></dt><dd>${c.r || ''}</dd></div>`)}</dl>`;
    P.querySelector('.filtro-gl').oninput = e => { const q = norm(e.target.value); P.querySelectorAll('.gl').forEach(d => d.hidden = q && !d.dataset.t.includes(q)); };
  }

  /* ---------------- vista: fuentes ---------------- */
  function vistaFuentes(m) {
    const usos = {};
    Object.values(m.conceptos).forEach(c => c.q.forEach(([f]) => usos[f] = (usos[f] || 0) + 1));
    $('#principal').innerHTML = h`<h1>📁 Material original</h1>
      <p class="lead">Los archivos de la carpeta <b>${esc(m.carpeta)}</b>. Cada cita de la página abre el PDF en la diapositiva exacta.</p>
      <table class="tabla fuentes-t"><tr><th>Archivo</th><th>Contenido</th><th>Citas</th></tr>
      ${Object.entries(m.fuentes).map(([k, f]) => `<tr><td>${linkFuente(m, k)}</td><td>${esc(f.desc || '')}</td><td>${usos[k] || '—'}</td></tr>`)}</table>
      <details class="ayuda"><summary>Reiniciar mi progreso en esta materia</summary>
        <p>Borra todas las marcas de "Lo sé" y "Repasar" guardadas en este navegador.</p><button class="btn peligro" data-a="reset">Borrar progreso</button></details>`;
    $('#principal').querySelector('[data-a=reset]').onclick = () => {
      if (confirm('¿Borrar todo el progreso de ' + m.nombre + '?')) { localStorage.removeItem(clave(m.id)); render(); }
    };
  }

  /* ---------------- búsqueda global ---------------- */
  function buscar(q) {
    const box = $('#resultados');
    q = norm(q.trim());
    if (q.length < 2) return cerrarResultados();
    const r = ruta();
    const mats = r[0] === 'm' && materias[r[1]] ? [materias[r[1]], ...Object.values(materias).filter(x => x.id !== r[1])] : Object.values(materias);
    const res = [];
    mats.forEach(m => Object.values(m.conceptos).forEach(c => {
      if (!c.ubic) return;
      const t = norm(c.t), cuerpo = norm(sinTags(c.r + ' ' + c.d + ' ' + c.k.join(' ') + ' ' + (c.a || '')));
      let p = 0;
      if (t === q) p = 100; else if (t.startsWith(q)) p = 80; else if (t.includes(q)) p = 60; else if (cuerpo.includes(q)) p = 20 + Math.min(10, cuerpo.split(q).length);
      if (p) res.push({ m, c, p });
    }));
    res.sort((a, b) => b.p - a.p);
    box.innerHTML = res.length ? res.slice(0, 25).map(({ m, c }) => `<a href="${ir('m', m.id, 'c', c.id)}"><b>${esc(c.t)}</b><span>${esc(m.corto)} · U${esc(unidadDe(m, c.id)?.n)}</span><small>${esc(sinTags(c.r).slice(0, 120))}</small></a>`).join('') : '<div class="sinres">Sin resultados</div>';
    box.hidden = false;
  }
  function cerrarResultados() { const b = $('#resultados'); if (b) b.hidden = true; }

  /* ---------------- inicio ---------------- */
  function aplicarTema(t) { document.documentElement.dataset.tema = t; localStorage.setItem('mf-tema', t); }

  window.App = {
    registro(lista) { registroLista = lista; },
    extender(o) { (o.modos || []).forEach(x => EXT.modos.push(x)); Object.assign(EXT.vistas, o.vistas || {}); },
    util: { $, esc, norm, sinTags, barajar, h, ir, ruta, estado, marcar, linkFuente, unidadDe, materias, render: () => render(), lateral: (m) => pintarLateral(m, ruta()), set teclado(f) { teclado = f; } },
    async iniciar() {
      aplicarTema(localStorage.getItem('mf-tema') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'));
      $('#tema').onclick = () => aplicarTema(document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro');
      $('#principal').innerHTML = '<p class="cargando">Cargando materias…</p>';
      await cargarTodo();
      const inp = $('#buscar');
      inp.addEventListener('input', () => buscar(inp.value));
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') { const a = $('#resultados a'); if (a) { location.hash = a.getAttribute('href'); inp.value = ''; inp.blur(); } }
        if (e.key === 'Escape') { inp.value = ''; cerrarResultados(); inp.blur(); }
      });
      $('#resultados').addEventListener('click', e => { if (e.target.closest('a')) { inp.value = ''; cerrarResultados(); } });
      document.addEventListener('click', e => { if (!e.target.closest('#resultados') && e.target !== inp) cerrarResultados(); });
      document.addEventListener('keydown', e => {
        if (e.key === '/' && document.activeElement !== inp && !/input|textarea|select/i.test(e.target.tagName)) { e.preventDefault(); inp.focus(); return; }
        if (teclado) teclado(e);
      });
      window.addEventListener('hashchange', () => { teclado = null; render(); });
      if (!location.hash && registroLista.length === 1) location.hash = ir('m', registroLista[0].id);
      else render();
    }
  };
})();
