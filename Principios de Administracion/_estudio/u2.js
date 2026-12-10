/* UNIDAD 2 — Planificación y toma de decisiones (Parte 1) · Administración estratégica (Parte 2) */
(function () {
const m = MATERIA('payo');

m.unidad({
  id: 'u2', n: 2, t: 'Planificación, toma de decisiones y administración estratégica',
  sub: 'La primera función del proceso administrativo: fijar objetivos, elegir cursos de acción y pensar la estrategia de largo plazo con herramientas clásicas (Porter, FODA) y digitales (Big Data, BI, ERP).',
  fuentes: ['U2A', 'U2B', 'TP2'],
  intro: '<p>La <b>Parte 1</b> trata el planeamiento (concepto, principios, proceso, niveles, tipos de planes, horizonte y objetivos SMART), herramientas actuales (escenarios y OKR) y la toma de decisiones (tipos, racionalidad, proceso, certeza/riesgo/incertidumbre, decisiones colaborativas y éticas, información e IA). La <b>Parte 2</b> pasa al nivel estratégico: proceso de planeamiento estratégico, cinco fuerzas de Porter, cadena de valor, estrategias genéricas, FODA y sus estrategias, tipos de estrategias y herramientas digitales.</p><p><b>Clave para relacionar:</b> el planeamiento fija los <b>estándares</b> que después usa el <b>control</b> (U5); sin planes no hay control.</p>',
  temas: [
    { t: 'El planeamiento', items: ['planeamiento-def', 'principios-planeamiento', 'importancia-planeamiento', 'proceso-planeamiento', 'niveles-planes', 'horizonte'] },
    { t: 'Tipos de planes y objetivos', items: ['tipos-planes', 'mision-vision', 'objetivos', 'smart'] },
    { t: 'Herramientas actuales de planificación', items: ['escenarios', 'okr'] },
    { t: 'Toma de decisiones', items: ['decision-def', 'tipos-decisiones', 'racionalidad', 'proceso-decisorio', 'certeza-riesgo', 'decisiones-colaborativas', 'etica-decisiones'] },
    { t: 'La información y la IA', items: ['informacion', 'ia-gestion'] },
    { t: 'Administración y planeamiento estratégico', items: ['adm-estrategica', 'planeamiento-estrategico', 'plan-trad-vs-estrategica'] },
    { t: 'Herramientas de análisis estratégico', items: ['porter-5f', 'cadena-valor', 'estrategias-genericas', 'foda', 'estrategias-foda', 'estrategia-tipos'] },
    { t: 'Herramientas de análisis estratégico digital', items: ['big-data', 'business-intelligence', 'dashboards', 'kpi', 'erp', 'casos-digitales'] }
  ]
});

/* ---------- Planeamiento ---------- */
m.c({ id: 'planeamiento-def', t: 'Concepto de planeamiento',
  r: 'Función por la cual se fijan objetivos, se idean cursos de acción para alcanzarlos y se elige el más conveniente según sus consecuencias y los recursos disponibles; decidir de antemano qué hacer.',
  a: 'Stoner, Freeman y Gilbert · Hitt, Black y Porter · Griffin y Ebert · Mintzberg · Robbins',
  d: `<p>Es forjar <b>anticipadamente</b> un curso de acción; implica orientación a objetivos y visualizar alternativas. Es la <b>primera función</b> del proceso administrativo y la base de las demás.</p>
  <table><tr><th>Autor</th><th>Definición</th></tr>
  <tr><td>Stoner, Freeman y Gilbert (1997)</td><td>Proceso para establecer metas y elegir los medios para alcanzarlas.</td></tr>
  <tr><td>Hitt, Black y Porter (2006)</td><td>Decidir adónde quiere llegar la compañía y cómo.</td></tr>
  <tr><td>Griffin y Ebert (2005)</td><td>Determinar qué necesita hacer la organización y la mejor forma.</td></tr>
  <tr><td>Mintzberg (2010)</td><td>Priorizar, poner las cosas en orden para decidir qué hacer y cuándo.</td></tr>
  <tr><td>Robbins (2013)</td><td>Definir objetivos, la estrategia general y jerarquizar planes; tiene que ver con <b>fines (qué)</b> y <b>medios (cómo)</b>.</td></tr></table>`,
  k: ['Pregunta 18 de la guía: concepto e importancia.', 'Fines (qué) + medios (cómo).', '"Planear" (la acción) vs. "planificación/plan" (el resultado) — TP2 V/F.'],
  q: [['U2A', 3, 'El Planeamiento es la función por la que se forja anticipadamente un curso de acción para moldear acontecimientos proyectados.'], ['U2A', 4, null]],
  rel: ['proceso-planeamiento', 'importancia-planeamiento', 'proceso-adm', 'control-def'] });

m.c({ id: 'principios-planeamiento', t: 'Principios del planeamiento (Reyes Ponce)',
  r: 'Precisión, flexibilidad, unidad, consistencia, rentabilidad y participación.',
  a: 'Agustín Reyes Ponce (2007)',
  d: `<ul><li><b>Precisión:</b> cuanto más preciso, menos improvisación y menos recursos desaprovechados.</li>
  <li><b>Flexibilidad:</b> los planes no son rígidos; se anticipan a eventualidades y se reevalúan.</li>
  <li><b>Unidad:</b> los planes de cada área se coordinan con el plan general.</li>
  <li><b>Consistencia:</b> integración de recursos, funciones y actividades hacia las metas.</li>
  <li><b>Rentabilidad:</b> los resultados deben superar los costos (también en organizaciones sin fines de lucro, en beneficios sociales).</li>
  <li><b>Participación:</b> planificar con quienes van a ejecutar.</li></ul>`,
  k: ['6 principios: <b>P-F-U-C-R-P</b>.', 'Por flexibilidad es FALSO que "debo mantener la planificación aunque cambie el entorno" (TP2).'],
  q: [['U2A', 5, 'Los planes no son rígidos, por el contrario, son flexibles y están abiertos a nuevos aprendizajes'], ['U2A', 6, null]],
  rel: ['planeamiento-def', 'escenarios'] });

m.c({ id: 'importancia-planeamiento', t: 'Importancia del planeamiento',
  r: 'Permite impactar el futuro en lugar de aceptarlo, da dirección, reduce la incertidumbre, promueve la innovación, facilita las decisiones y da sentido de propósito.',
  d: `<ul><li>Impactar el futuro en vez de aceptarlo.</li><li>Imagen clara de la dirección a seguir.</li><li>Reducir la incertidumbre.</li><li>Promover la innovación.</li><li>Facilitar la toma de decisiones.</li><li>Dar dirección y sentido de propósito.</li></ul>
  <p>Además es la base del <b>control</b>: sin plan no hay estándar contra el cual comparar.</p>`,
  k: ['TP2 ej. 1: explicar por qué es imprescindible + ejemplo.', '"Planificar no es adivinar el futuro, es prepararse para él."'],
  q: [['U2A', 7, 'Hace posible impactar el futuro en lugar de aceptarlo.']],
  rel: ['planeamiento-def', 'control-def'] });

m.c({ id: 'proceso-planeamiento', t: 'Proceso del planeamiento (8 etapas)',
  r: 'Atención a oportunidades, establecer objetivos, considerar premisas, identificar alternativas, compararlas, elegir una, formular planes de apoyo y convertirlos en presupuestos.',
  d: `<ol><li><b>Atención a las oportunidades:</b> mercado, competencia, deseos de clientes, fortalezas y debilidades propias.</li>
  <li><b>Establecimiento de objetivos:</b> dónde queremos estar, qué y cuándo.</li>
  <li><b>Premisas:</b> ¿en qué condiciones internas y externas operarán los planes?</li>
  <li><b>Identificación de alternativas</b> más promisorias.</li>
  <li><b>Comparación de alternativas</b> con base en las metas.</li>
  <li><b>Elección</b> de un curso de acción.</li>
  <li><b>Planes de apoyo:</b> comprar equipos, materiales, contratar y capacitar, lanzar productos.</li>
  <li><b>Presupuestos:</b> pasar los planes a cifras (ventas, gastos, inversiones).</li></ol>`,
  k: ['Pregunta 19 de la guía.', 'Termina en presupuesto (plan en números) → base del control presupuestario.', 'Pasos 4–6 son, en sí, un proceso de decisión.'],
  q: [['U2A', 8, null], ['U2A', 10, 'Conversión de los planes en cifras mediante la formulación de presupuestos']],
  rel: ['planeamiento-def', 'proceso-decisorio', 'tipos-planes', 'control-presupuestario'] });

m.c({ id: 'niveles-planes', t: 'Niveles del planeamiento: estratégico, táctico y operativo',
  r: 'Estratégico (alta dirección, largo plazo, toda la organización), táctico (gerentes medios, mediano plazo, cada área) y operativo (primera línea, corto plazo, tareas cotidianas).',
  d: `<table><tr><th>Nivel</th><th>Quién</th><th>Plazo</th><th>Decisiones</th></tr>
  <tr><td><b>Estratégico</b> (superior)</td><td>Alta dirección</td><td>Largo</td><td>Estratégicas, no programadas; asignan recursos a objetivos estratégicos</td></tr>
  <tr><td><b>Táctico</b> (medio)</td><td>Gerentes de cada área funcional</td><td>Mediano</td><td>Tácticas, programadas y no programadas</td></tr>
  <tr><td><b>Operativo</b> (técnico)</td><td>Administradores de primera línea</td><td>Corto</td><td>Tácticas y programadas; quehacer cotidiano (programas)</td></tr></table>
  <p>La lógica: cada nivel <b>apoya y se coordina con el superior</b>, con más detalle cuanto más abajo.</p>`,
  k: ['Pregunta 20 de la guía: niveles + horizonte.', 'Estratégico-alta dirección-largo · Táctico-medios-mediano · Operativo-primera línea-corto.', 'Mismos niveles en objetivos, decisiones y control.'],
  q: [['U2A', 12, 'Los planes operativos, también denominados programas, son llevados a cabo por los administradores de primera línea'], ['U2A', 11, null]],
  rel: ['horizonte', 'objetivos', 'tipos-decisiones', 'niveles-control', 'administrador'] });

m.c({ id: 'horizonte', t: 'Horizonte de planeamiento',
  r: 'Alcance en el tiempo de las decisiones presentes: corto plazo (menos de un año), mediano (1 a 3–5 años según la industria) y largo plazo (más de 5 años).',
  d: `<ul><li><b>Corto plazo:</b> decisiones dentro de un período menor al año calendario.</li><li><b>Mediano plazo:</b> más de un año y hasta 3 o 5 años, según la industria.</li><li><b>Largo plazo:</b> más de 5 años.</li></ul>
  <p>Es una medida <b>relativa</b> (depende de la industria).</p>`,
  k: ['< 1 año · 1–5 años · > 5 años.', 'TP2: aplicarlo al planeamiento de tu carrera.'],
  q: [['U2A', 24, 'Se refiere al alcance en el tiempo de las decisiones presentes.']],
  rel: ['niveles-planes', 'objetivos'] });

m.c({ id: 'tipos-planes', t: 'Tipos de planes',
  r: 'Misiones o propósitos, visión, objetivos, estrategias, políticas, procedimientos, reglas, programas y presupuestos.',
  d: `<table><tr><th>Plan</th><th>Qué es</th><th>Ejemplo</th></tr>
  <tr><td><b>Misión / propósito</b></td><td>Razón de ser duradera. "¿Cuál es nuestra razón de ser?"</td><td>"Educar es servir, y nuestra institución es servicio"</td></tr>
  <tr><td><b>Visión</b></td><td>Hacia dónde va a largo plazo. "¿Qué queremos ser?"</td><td>Ser la universidad referente de la región</td></tr>
  <tr><td><b>Objetivos o metas</b></td><td>Fines hacia los que se dirige la actividad</td><td>Reducir 20% la deserción</td></tr>
  <tr><td><b>Estrategias</b></td><td>Determinan objetivos de largo plazo, cursos de acción y asignación de recursos</td><td>Expandirse a nuevos mercados</td></tr>
  <tr><td><b>Políticas</b></td><td>Guías generales que orientan la toma de decisiones dentro de un área</td><td>Capacitar a los empleados para posibles promociones</td></tr>
  <tr><td><b>Procedimientos</b></td><td>Secuencia precisa de acciones (método)</td><td>Facturar en cuadruplicado: original al cliente, duplicado y triplicado a contaduría…</td></tr>
  <tr><td><b>Reglas</b></td><td>Acción específica que debe (o no) seguirse; sin discrecionalidad</td><td>Pesar y medir toda materia prima que ingrese; depositar a diario lo recaudado</td></tr>
  <tr><td><b>Programas</b></td><td>Conjunto de metas, políticas, procedimientos, reglas y recursos para un curso de acción, con presupuesto</td><td>Plan de promoción de carreras en colegios de Posadas</td></tr>
  <tr><td><b>Presupuestos</b></td><td>Resultados esperados en números</td><td>$6.800.000 para sueldos del primer semestre</td></tr></table>
  <p><b>Política vs. regla:</b> la política deja margen de decisión (orienta); la regla no deja discrecionalidad (manda). No son "lo mismo en distintos niveles".</p>`,
  k: ['Pregunta 21 de la guía.', '9 tipos: Misión, Visión, Objetivos, Estrategias, Políticas, Procedimientos, Reglas, Programas, Presupuestos.', 'Misión ≠ visión (TP2 V/F: falso).', 'Las políticas ayudan a no analizar la misma situación cada vez.'],
  e: 'Los ejemplos de la tabla son los enunciados del TP2, ejercicio 3.',
  q: [['U2A', 13, null], ['U2A', 18, 'Son declaraciones o interpretaciones generales que orientan o dirigen las reflexiones para la toma de decisiones.'], ['U2A', 21, 'La finalidad de una regla es manifestar una decisión gerencial sobre si cierta acción debe seguirse.']],
  rel: ['mision-vision', 'objetivos', 'estrategia-tipos', 'manuales', 'control-presupuestario'] });

m.c({ id: 'mision-vision', t: 'Misión y visión',
  r: 'La misión es la razón de ser de la organización ("¿cuál es nuestra razón de ser?"); la visión, lo que pretende llegar a ser en el largo plazo ("¿qué queremos ser?").',
  d: `<ul><li><b>Misión:</b> identifica la función o tarea básica; declaración <b>duradera</b> del propósito. Mira el <b>presente</b>.</li><li><b>Visión:</b> declaración de hacia dónde se dirige la empresa a largo plazo. Mira el <b>futuro</b>.</li></ul>
  <p>Ambas expresan los <b>objetivos organizacionales</b> y son el primer paso del proceso de planificación estratégica (misión actual).</p>`,
  k: ['Misión = quiénes somos / para qué existimos.', 'Visión = qué queremos ser.'],
  q: [['U2A', 14, 'Responde a la pregunta: “¿Cuál es nuestra razón de ser?”'], ['U2A', 15, 'Responde a la pregunta: “¿Qué queremos ser?”']],
  rel: ['tipos-planes', 'objetivos', 'planeamiento-estrategico', 'cultura-empresarial'] });

m.c({ id: 'objetivos', t: 'Objetivos: organizacionales, funcionales e individuales; cuantitativos y cualitativos',
  r: 'Fines hacia los que se dirigen las actividades; deben ser verificables. Se escalonan en organizacionales (estratégicos), funcionales (tácticos) e individuales (operativos), y pueden ser cuantitativos o cualitativos.',
  d: `<p>Deben ser <b>verificables</b>: al final del período hay que poder comprobar si se cumplieron. Facilitan medir eficacia, eficiencia y efectividad.</p>
  <table><tr><th>Tipo</th><th>Dónde se expresan</th><th>Nivel</th><th>Plazo</th></tr>
  <tr><td>Organizacionales</td><td>Misión y visión</td><td>Estratégico</td><td>Largo</td></tr>
  <tr><td>Funcionales</td><td>Áreas clave, divisiones, departamentos</td><td>Táctico</td><td>Mediano</td></tr>
  <tr><td>Individuales</td><td>Desempeño y desarrollo personal</td><td>Operativo</td><td>Corto</td></tr></table>
  <ul><li><b>Cuantitativos:</b> medibles numéricamente (beneficios, cuota de mercado, costos, n.º de clientes).</li>
  <li><b>Cualitativos:</b> medición subjetiva (satisfacción, imagen, calidad percibida, consolidación).</li></ul>`,
  k: ['Pregunta 22 de la guía (con SMART).', 'Los objetivos NO siempre son cuantitativos (TP2 V/F: falso).', 'Verificables.'],
  q: [['U2A', 25, 'El principal interés radicará en que estos objetivos sean verificables'], ['U2A', 30, null]],
  rel: ['smart', 'okr', 'niveles-planes', 'eficacia-eficiencia', 'proceso-control'] });

m.c({ id: 'smart', t: 'Objetivos SMART',
  r: 'Los objetivos deben ser Específicos, Medibles, Alcanzables, Relevantes y Temporizados (Doran, 1981).',
  a: 'George Doran (1981)',
  d: `<ul><li><b>S — Específicos:</b> concretos; impulsan motivación y rendimiento.</li><li><b>M — Medibles:</b> susceptibles de ser medidos.</li><li><b>A — Alcanzables:</b> un reto, pero posible.</li><li><b>R — Relevantes:</b> en línea con los objetivos de la organización.</li><li><b>T — Temporizados:</b> plazo bien definido.</li></ul>
  <p><b>SMART vs. OKR:</b> SMART busca metas <b>realistas y alcanzables</b>; OKR, metas <b>ambiciosas</b> que empujan a superarse.</p>`,
  e: 'No SMART: "vender más". SMART: "aumentar las ventas online un 15% en el segundo semestre de 2026".',
  k: ['S-M-A-R-T.', 'Los KPI también deben cumplir SMART (U5).'],
  q: [['U2A', 29, null], ['U2A', 67, 'SMART goals: Metodología para formular metas específicas, medibles, alcanzables, relevantes y temporales (Doran, 1981).']],
  rel: ['objetivos', 'okr', 'kpi'] });

/* ---------- Escenarios y OKR ---------- */
m.c({ id: 'escenarios', t: 'Análisis de escenarios',
  r: 'Forma de imaginar distintos futuros posibles (optimista, moderado, pesimista) a partir de una variable crítica, definiendo qué hacer en cada uno; reduce la incertidumbre sin pretender adivinar.',
  a: 'Porter (2008) · Schoemaker (1995) · Godet (2007, simulación)',
  d: `<p><b>Elementos:</b> 1) <b>variable crítica</b> (factor principal que puede cambiar, ej. precio del combustible); 2) <b>escenarios posibles</b> (optimista, moderado, pesimista); 3) <b>acciones</b> para cada uno.</p>
  <p><b>Características:</b> se basa en la incertidumbre; múltiples futuros; integra factores internos y externos. <b>Porter</b> los usa para analizar la posición competitiva; <b>Schoemaker</b>, como aprendizaje organizacional. <b>Godet</b>: simulación estratégica con modelos cuantitativos o digitales antes de decidir.</p>
  <p>Un buen escenario responde: <b>¿qué puede pasar? y ¿qué haríamos si pasa?</b></p>`,
  e: 'Pyme de miel en Misiones (2.000 frascos/mes). Variable: combustible. Optimista (estable): reforzar ventas y planificar exportaciones. Moderado (+10–15%): optimizar rutas, acuerdos logísticos, trasladar parte al precio. Pesimista (+30%): menos entregas, priorizar mayoristas, compartir cargas con otras pymes.',
  k: ['"Sirve para imaginar futuros posibles."', 'Ninguna empresa debe depender de un único plan.', 'TP2 ej. 4: armar los 3 escenarios.'],
  q: [['U2A', 32, 'No significa adivinar lo que va a ocurrir, sino explorar alternativas que podrían presentarse, ayudando a reducir la incertidumbre.'], ['U2A', 35, null]],
  rel: ['contingencias', 'principios-planeamiento', 'ia-gestion', 'certeza-riesgo'] });

m.c({ id: 'okr', t: 'OKR (Objectives and Key Results)',
  r: 'Sistema de gestión que combina un objetivo cualitativo e inspirador con resultados clave cuantitativos para alinear a toda la organización; nació en Intel y lo popularizó Google.',
  a: 'Niven y Lamorte (2016) · Doerr (2018)',
  d: `<p><b>Para qué:</b> alinear esfuerzos y evitar que cada área trabaje aislada; medir el progreso con indicadores claros.</p>
  <p><b>Características:</b> claros y medibles, ambiciosos, transparentes (visibles para todos), revisión en ciclos cortos (trimestral).</p>
  <p><b>Elementos:</b> <b>Objective</b> (qué lograr, inspirador) + <b>Key Results</b> (cómo medirlo).</p>`,
  e: 'O: aumentar ventas online. KR1: +20% tráfico web. KR2: conversión al 10%. KR3: abandono de carrito al 15%.<br>Para tu carrera (TP2): O: avanzar fuerte en la carrera este año. KR1: aprobar 6 finales. KR2: promedio ≥ 7.',
  k: ['O cualitativo + KR cuantitativos.', 'Intel → Google.', 'OKR = ambicioso; SMART = realista.'],
  q: [['U2A', 37, 'Los OKR (Objectives and Key Results) son un sistema de gestión que combina objetivos cualitativos con resultados cuantitativos.'], ['U2A', 38, null]],
  rel: ['smart', 'objetivos', 'kpi'] });

/* ---------- Decisiones ---------- */
m.c({ id: 'decision-def', t: 'Toma de decisiones: concepto',
  r: 'Elección de un curso de acción entre varias alternativas; es el núcleo de la planeación: sin decisión (compromiso de recursos) no hay plan.',
  d: `<p>Hasta que no se comprometen recursos, dirección o reputación, solo hay "estudios de planeación y análisis". Decidir supone siempre algún grado de riesgo.</p>`,
  k: ['Pregunta 23 de la guía: concepto, tipos y decisiones en contextos complejos.', 'Núcleo de la planeación.'],
  q: [['U2A', 39, 'La toma de decisiones es el núcleo de la planeación, y se define como un curso de acción entre varias alternativas.']],
  rel: ['tipos-decisiones', 'proceso-decisorio', 'planeamiento-def', 'roles-gerenciales'] });

m.c({ id: 'tipos-decisiones', t: 'Tipos de decisiones',
  r: 'Por jerarquía (estratégicas, tácticas, operativas), por método (programadas y no programadas) y por quiénes deciden (colectivas, caóticas, autoritarias, mayoritarias).',
  d: `<p><b>Según su jerarquía:</b></p><ul><li><b>Estratégicas:</b> la meta última ("¿a qué se dedicará la empresa?"); alta dirección.</li><li><b>Tácticas:</b> el método para cumplir objetivos ("¿cómo será la capacitación?").</li><li><b>Operativas:</b> tareas específicas ("¿cuánto debe tardar cada función?").</li></ul>
  <p><b>Según su método:</b></p><ul><li><b>Programadas:</b> situaciones de rutina con procedimiento previsto (cliente sin DNI al pagar con tarjeta).</li><li><b>No programadas:</b> problemas nuevos e importantes sin método (competir contra un producto sustituto nuevo).</li></ul>
  <p><b>Según cuántos deciden:</b> colectivas (más puntos de vista, más difíciles), caóticas (falta de liderazgo, impulsivas), autoritarias (todos siguen al líder acríticamente), mayoritarias (la minoría podría tener razón).</p>`,
  k: ['Programadas = rutina; no programadas = nuevas.', 'Alta dirección → no programadas; operativo → programadas.'],
  q: [['U2A', 41, 'Decisiones no programadas: son las que se aplican a problemas nuevos, inusualmente importantes, donde no hay un método para solucionarlos.'], ['U2A', 40, null], ['U2A', 42, null]],
  rel: ['decision-def', 'niveles-planes', 'decisiones-colaborativas', 'manuales'] });

m.c({ id: 'racionalidad', t: 'Racionalidad administrativa y sus límites',
  r: 'Decidir racionalmente es entender los cursos de acción hacia una meta, reunir información, evaluar alternativas y elegir la mejor; pero rara vez se logra una racionalidad total.',
  d: `<p>Quien decide racionalmente intenta alcanzar una meta, entiende los cursos de acción posibles, reúne información, analiza alternativas y quiere la mejor solución.</p>
  <p><b>Limitaciones (racionalidad limitada):</b></p><ol><li>Las decisiones se aplican al <b>futuro</b>, que casi siempre es incierto.</li><li>Es difícil <b>identificar todas las alternativas</b>, sobre todo ante algo nuevo.</li><li>Casi nunca se pueden <b>analizar todas</b>, ni con software.</li></ol>`,
  k: ['Racionalidad total = casi imposible en administración.', '3 límites: futuro incierto, no se identifican todas las alternativas, no se analizan todas.'],
  q: [['U2A', 44, 'En raras ocasiones las personas logran una racionalidad total, sobre todo en la administración']],
  rel: ['proceso-decisorio', 'certeza-riesgo', 'informacion'] });

m.c({ id: 'proceso-decisorio', t: 'Proceso decisorio y herramientas para analizar alternativas',
  r: 'Se desarrollan alternativas, se confirman los objetivos, se establecen resultados esperados y se evalúan con funciones de valor; para elegir se usa experiencia, experimentación e investigación y análisis.',
  d: `<p><b>Etapas</b> (según el proceso de planeamiento y el material): 1) reconocer el problema u oportunidad y confirmar objetivos; 2) <b>desarrollar alternativas</b>; 3) <b>evaluarlas</b> asignando funciones de valor que permitan cuantificarlas, compararlas y ordenarlas; 4) <b>elegir</b>; 5) implementar y controlar.</p>
  <p><b>Herramientas para seleccionar alternativas:</b></p><ul>
  <li><b>Experiencia:</b> genera buen juicio (a veces intuición), pero hay gerentes que no aprenden de sus errores.</li>
  <li><b>Experimentación:</b> probar una alternativa y ver qué pasa; útil con factores intangibles, pero costosa.</li>
  <li><b>Investigación y análisis:</b> comprender el problema buscando relaciones entre variables, restricciones y premisas; la más efectiva para decisiones importantes ("lápiz y papel" o computadora).</li></ul>`,
  k: ['Pregunta 24 de la guía: etapas del proceso decisorio.', '3 enfoques: experiencia, experimentación, investigación y análisis.'],
  q: [['U2A', 45, 'Esta es la etapa en la que se desarrollan alternativas, se confirman y revisan los objetivos, y se establecen resultados (a priori) para cada decisión.'], ['U2A', 46, null], ['U2A', 49, null]],
  rel: ['decision-def', 'proceso-planeamiento', 'racionalidad', 'ia-gestion'] });

m.c({ id: 'certeza-riesgo', t: 'Decisiones en certeza, riesgo e incertidumbre',
  r: 'Certeza: se sabe qué ocurrirá y la información es confiable. Riesgo: la información existe aunque incompleta y se pueden estimar probabilidades. Incertidumbre: datos escasos, poco confiables y relaciones desconocidas.',
  d: `<ul><li><b>Certeza:</b> información disponible y confiable; se conocen las relaciones causa-efecto.</li>
  <li><b>Riesgo:</b> información real pero incompleta; se estiman <b>probabilidades objetivas</b> (modelos matemáticos) o <b>subjetivas</b> (juicio y experiencia).</li>
  <li><b>Incertidumbre:</b> escasa base de datos, no se sabe si son confiables, la situación puede cambiar y no se pueden evaluar las interacciones.</li></ul>
  <p>Casi todas las decisiones se toman con algún grado de incertidumbre. En contextos complejos ayudan los escenarios, la simulación y la IA.</p>`,
  k: ['Certeza → riesgo (probabilidades) → incertidumbre.', 'Decisiones en contextos complejos (guía 23): escenarios, colaboración, IA.'],
  q: [['U2A', 51, 'En una situación con riesgos la información real puede existir, aunque incompleta.'], ['U2A', 50, null]],
  rel: ['racionalidad', 'escenarios', 'ia-gestion', 'vuca'] });

m.c({ id: 'decisiones-colaborativas', t: 'Decisiones colaborativas',
  r: 'Decisiones en las que participan varias personas o grupos mediante intercambio, debate y construcción conjunta; más lentas pero de mejor calidad y legitimidad.',
  a: 'Robbins y Coulter (2022) · Chiavenato (2020) · Mintzberg (2010)',
  d: `<p><b>Para qué:</b> aprovechar la diversidad, aumentar la legitimidad y la calidad; fomentan motivación y compromiso (Chiavenato).</p>
  <p><b>Características:</b> participativas, transversales, más completas (menos errores), <b>más lentas</b>.</p>
  <p><b>Elementos:</b> grupos o equipos; mecanismos de diálogo (reuniones, talleres, plataformas); métodos de consenso (votación, debate, acuerdos).</p>
  <p><b>Riesgo:</b> Mintzberg advierte sobre la <b>parálisis por análisis</b> (demasiada deliberación retrasa la decisión). Clave: escuchar a todos, pero decidir a tiempo.</p>`,
  k: ['Ventajas: más ideas, legitimidad, compromiso. Desventajas: lentitud, conflictos, conformidad.', 'Parálisis por análisis (Mintzberg).'],
  q: [['U2A', 54, 'Las decisiones colaborativas son aquellas en las que participan varias personas o grupos dentro de una organización.'], ['U2A', 55, null]],
  rel: ['decisiones-grupo', 'tipos-decisiones', 'etica-decisiones'] });

m.c({ id: 'etica-decisiones', t: 'Ética en la toma de decisiones',
  r: 'Aplicar principios de justicia, responsabilidad y respeto a las personas en cada decisión; no todo lo rentable es correcto.',
  a: 'Robbins y Coulter · Chiavenato · Mill (utilitarismo) · Kant (deontología)',
  d: `<p>Las decisiones éticas consideran el impacto social y ambiental, no solo la rentabilidad. Sirven para mantener la <b>credibilidad y confianza</b> de clientes, empleados y sociedad; la ética es pilar del liderazgo responsable.</p>
  <p><b>Características:</b> basadas en valores universales, responsables (corto y largo plazo), transversales.</p>
  <p><b>Elementos:</b> principios éticos, códigos de conducta, dilemas éticos (interés económico vs. responsabilidad social).</p>
  <p><b>Enfoques:</b> <b>utilitarista</b> (Mill: mayor beneficio para la mayoría) vs. <b>deontológico</b> (Kant: actuar por deber y principios, no solo por resultados).</p>`,
  e: 'TP2: una pyme debe elegir entre despedir a 5 empleados o buscar otras alternativas de ahorro. Desde la deontología, mantenerlos y buscar alternativas respeta el deber hacia las personas; desde el utilitarismo se evalúa qué deja el mayor beneficio total.',
  k: ['"No todo lo que es rentable es correcto."', 'Utilitarismo (consecuencias) vs. deontología (deber).'],
  q: [['U2A', 56, 'La ética enseña que no todo lo que es rentable es correcto'], ['U2A', 57, null]],
  rel: ['rse', 'decisiones-colaborativas', 'etica-control'] });

m.c({ id: 'informacion', t: 'La información: objetivos, características e influencia en las decisiones',
  r: 'Medición, comunicación e interpretación de hechos con repercusión económica para facilitar decisiones y control. Para ser valiosa debe ser exacta, completa, económica, flexible, confiable, pertinente, simple, oportuna, verificable, accesible y segura.',
  a: 'Stair y Reynolds (2000)',
  d: `<p>Influye directamente en el proceso administrativo: informes, estados de situación, reportes, índices de gestión, estadísticas.</p>
  <p><b>Objetivos:</b> transmitir lo necesario para decidir e influir en la actitud del personal para que sus objetivos armonicen con los de la empresa.</p>
  <p><b>Características (Stair y Reynolds):</b></p><ul>
  <li><b>Exacta:</b> sin errores ("si entra basura, sale basura").</li><li><b>Completa:</b> todos los datos importantes.</li><li><b>Económica:</b> su valor debe superar su costo.</li><li><b>Flexible:</b> útil para muchos propósitos.</li><li><b>Confiable:</b> depende del método y la fuente (un rumor anónimo no lo es).</li><li><b>Pertinente:</b> realmente importante para quien decide.</li><li><b>Simple:</b> el exceso genera sobrecarga.</li><li><b>Oportuna:</b> llega cuando se necesita.</li><li><b>Verificable:</b> se puede comprobar.</li><li><b>Accesible:</b> para usuarios autorizados, en formato y momento correctos.</li><li><b>Segura:</b> protegida de accesos no autorizados.</li></ul>`,
  k: ['Pregunta 25 de la guía.', '11 características (truco: "ECO-FLEX-CON-PER-SIM-OPO-VER-ACC-SEG").', 'Mala información → mala decisión.'],
  q: [['U2A', 59, 'Si la información no cumple con alguna de estas características se corre el riesgo de tomar una mala interpretación y por lo tanto una mala decisión.'], ['U2A', 60, null], ['U2A', 62, null]],
  rel: ['decision-def', 'business-intelligence', 'ciberseguridad', 'sistema-control'] });

m.c({ id: 'ia-gestion', t: 'Inteligencia artificial aplicada a la gestión',
  r: 'Uso de algoritmos, modelos predictivos y aprendizaje automático para apoyar el proceso administrativo; no reemplaza al administrador, lo asiste.',
  a: 'Davenport y Ronanki (2018) · Brynjolfsson y McAfee (2017)',
  d: `<p><b>Finalidad:</b> optimizar procesos, anticipar el mercado y resolver problemas complejos bajo incertidumbre.</p>
  <p><b>Atributos:</b> automatización de tareas repetitivas, predicción de tendencias, aprendizaje continuo.</p>
  <p><b>Componentes:</b> algoritmos predictivos, procesamiento de datos, <b>simulaciones digitales</b> (evaluar alternativas antes de ejecutarlas).</p>
  <p>Davenport y Ronanki: apoyo estratégico. Brynjolfsson y McAfee: transformación de la productividad. Impulsa decisiones basadas en evidencia.</p>`,
  k: ['"La IA no reemplaza al administrador, sino que lo asiste."', 'Simulación de escenarios.'],
  q: [['U2A', 64, 'La IA no reemplaza al administrador, sino que lo asiste al ofrecer datos y proyecciones que mejoran sus decisiones.'], ['U2A', 65, null]],
  rel: ['escenarios', 'big-data', 'modelo-cuantitativo', 'tec-disruptivas'] });

/* ---------- Administración estratégica ---------- */
m.c({ id: 'adm-estrategica', t: 'Administración estratégica',
  r: 'Proceso sistemático por el cual la organización analiza su situación, define objetivos de largo plazo y elige cursos de acción, asignando recursos; mira hacia afuera (oportunidades y amenazas) y hacia adentro (fortalezas y debilidades).',
  d: `<p>El <b>enfoque estratégico</b> es una doble mirada: al <b>entorno</b> (O y A) y al <b>interior</b> (F y D). Por eso el FODA es la herramienta síntesis.</p>`,
  k: ['Doble mirada: externa + interna.', 'Largo plazo + asignación de recursos.'],
  q: [['U2B', 3, 'El enfoque estratégico implica una doble mirada: hacia el entorno, identificando oportunidades y amenazas; y hacia el interior de la organización']],
  rel: ['planeamiento-estrategico', 'foda', 'drucker'] });

m.c({ id: 'planeamiento-estrategico', t: 'Planeamiento estratégico: concepto, importancia y proceso',
  r: 'Proceso por el cual la organización define su rumbo a largo plazo analizando su entorno y recursos (Mintzberg). Proceso: misión → análisis externo → análisis interno → formulación → implementación → evaluación y mejora.',
  a: 'Mintzberg (2010)',
  d: `<p><b>Importancia:</b> anticipar cambios, orientar recursos y asegurar coherencia entre objetivos y acciones.</p>
  <p><b>Proceso básico:</b> diagnóstico → objetivos → estrategias → recursos → control.</p>
  <p><b>Proceso de planificación estratégica (6 pasos):</b></p><ol>
  <li><b>Misión actual:</b> definir misión, visión, valores y objetivos.</li>
  <li><b>Análisis externo:</b> oportunidades y amenazas (PESTEL, competencia, mercado).</li>
  <li><b>Análisis interno:</b> fortalezas y debilidades (recursos, capacidades, cultura).</li>
  <li><b>Formulación:</b> definir alternativas y elegir estrategias.</li>
  <li><b>Implementación:</b> asignar recursos, responsables y acciones.</li>
  <li><b>Evaluación y mejora:</b> monitorear, comparar con lo planificado y ajustar.</li></ol>
  <p>Agrupadas en tres grandes etapas: <b>formulación, implementación, evaluación</b> (no lineales: se revisan continuamente).</p>`,
  k: ['Preguntas 26 y 27 de la guía.', 'Los pasos 2 y 3 juntos = FODA.', '"La estrategia no es solo lo que se planea, sino lo que la organización aprende en el camino" (Mintzberg).'],
  e: 'Pyme yerbatera de Misiones que planifica ampliar exportaciones en 5 años invirtiendo en certificaciones de calidad y alianzas internacionales.',
  q: [['U2B', 4, 'El planeamiento estratégico es el proceso mediante el cual una organización define su rumbo a largo plazo, analizando su entorno y recursos disponibles (Mintzberg, 2010).'], ['U2B', 5, null], ['U2B', 56, null]],
  rel: ['adm-estrategica', 'plan-trad-vs-estrategica', 'pestel', 'foda', 'mision-vision', 'control-estrategico'] });

m.c({ id: 'plan-trad-vs-estrategica', t: 'Planeación tradicional vs. planeación estratégica',
  r: 'La tradicional se concentra en el corto plazo, usa herramientas proyectivas (tendencias) y produce objetivos, políticas, presupuestos; la estratégica mira el largo plazo, usa FODA, competitividad y cadena de valor, y produce misión, visión, estrategias e indicadores.',
  d: `<table><tr><th></th><th>Tradicional</th><th>Estratégica</th></tr>
  <tr><td>Plazo</td><td>Corto</td><td>Largo</td></tr>
  <tr><td>Herramientas</td><td>Proyectivas (tendencias)</td><td>Matriz FODA, análisis de competitividad, oferta de valor, cadena de valor</td></tr>
  <tr><td>Productos</td><td>Objetivos, políticas, estrategias, presupuestos, procedimientos</td><td>Misión, visión, objetivos estratégicos, estrategias corporativas/tácticas/operativas, indicadores de gestión</td></tr></table>`,
  k: ['TP2 Parte II ej. 1: diferencia entre planeamiento y planeamiento estratégico.'],
  q: [['U2B', 12, 'La planeación estratégica: concentra sus esfuerzos en el largo plazo']],
  rel: ['planeamiento-def', 'planeamiento-estrategico'] });

m.c({ id: 'porter-5f', t: 'Las cinco fuerzas competitivas de Porter',
  r: 'La rentabilidad (atractivo) de un sector depende de cinco fuerzas: rivalidad entre competidores, poder de negociación de proveedores, poder de negociación de clientes, amenaza de sustitutos y amenaza de nuevos entrantes.',
  a: 'Michael Porter',
  d: `<ol><li><b>Rivalidad competitiva:</b> a más competencia, menos rentabilidad (guerras de precios). Síntomas: baja rentabilidad, mucha publicidad, servicios gratis, productos indiferenciados, capacidad ociosa.</li>
  <li><b>Poder de los proveedores:</b> síntomas: condiciones de venta estrictas, sin descuentos ni servicios extra, solo productos estándar.</li>
  <li><b>Poder de los clientes:</b> a mayor poder, más concesiones y menos rentabilidad; es la otra cara del poder de los proveedores.</li>
  <li><b>Amenaza de sustitutos:</b> productos que satisfacen la misma necesidad (manteca/margarina, carne/pollo, gaseosa/agua saborizada).</li>
  <li><b>Amenaza de competidores potenciales:</b> depende de las <b>barreras de entrada</b>: cuanto más bajas, mayor amenaza.</li></ol>`,
  e: 'Pizzería de barrio: si abre otra igual al lado (barreras bajas), la amenaza de entrantes es alta; el delivery de hamburguesas es un sustituto; las apps de delivery son clientes/intermediarios con mucho poder.',
  k: ['Pregunta 28 de la guía.', 'Analiza el <b>sector</b> (entorno competitivo), no la empresa por dentro.', 'Barreras de entrada bajas → amenaza alta.'],
  q: [['U2B', 13, 'la rentabilidad de un sector industrial (y, por lo tanto, buena parte de su atractivo) depende de cinco fuerzas competitivas'], ['U2B', 18, null]],
  rel: ['cadena-valor', 'estrategias-genericas', 'entorno', 'foda'] });

m.c({ id: 'cadena-valor', t: 'Cadena de valor',
  r: 'Herramienta de Porter que descompone la empresa en actividades primarias y de apoyo para ver cuánto valor agrega cada una y cómo aumentar el margen (ventas − costos) y lograr ventaja competitiva.',
  a: 'Michael Porter',
  d: `<p>Determina el valor agregado de cada actividad al producto final, que conforma el precio. <b>Margen</b> = ventas − costos; hay ventaja competitiva cuando la empresa logra aumentarlo (vender más, gastar menos o ambas).</p>
  <p><b>Actividades primarias</b> (elaboración física y transferencia al comprador):</p><ul>
  <li><b>Logística interna:</b> recepción y almacenamiento de materias primas.</li><li><b>Operaciones:</b> transformación de insumos en productos.</li><li><b>Logística externa:</b> distribución del producto terminado, pedidos, depósitos.</li><li><b>Marketing y ventas:</b> inducir y facilitar la compra.</li><li><b>Servicios posventa:</b> instalación, soporte, reclamos, reparaciones.</li></ul>
  <p><b>Actividades de apoyo</b> (no contribuyen directamente, pero son necesarias):</p><ul>
  <li><b>Infraestructura:</b> planificación, contabilidad, finanzas, dirección.</li><li><b>Recursos humanos:</b> búsqueda, contratación, motivación.</li><li><b>Desarrollo de tecnología / I+D.</b></li><li><b>Compras (abastecimiento).</b></li></ul>`,
  e: 'McDonald\'s: infraestructura (jefes de área, abogado general), RRHH (sitio de carreras), tecnología (sistema POS), compras (Jaggaer), logística entrante (proveedores de bajo costo), operaciones (franquicias, 36.000 locales), logística de salida (mostrador, autoservicio), marketing (redes, vallas), servicio (capacitación).',
  k: ['Preguntas 29, 30 y 31 de la guía.', '5 primarias: logística interna, operaciones, logística externa, marketing y ventas, posventa.', '4 de apoyo: infraestructura, RRHH, tecnología, compras.', 'Margen = ventas − costos.'],
  q: [['U2B', 19, 'consiste en un modelo que determina el valor agregado de cada actividad al producto final'], ['U2B', 21, null], ['U2B', 22, null], ['U2B', 23, null], ['U2B', 24, null]],
  rel: ['porter-5f', 'estrategias-genericas', 'foda'] });

m.c({ id: 'estrategias-genericas', t: 'Estrategias competitivas genéricas de Porter',
  r: 'Liderazgo en costos (el menor precio), diferenciación (calidad o innovación) y enfoque o segmentación (atender un nicho).',
  a: 'Michael Porter',
  d: `<p>Una estrategia competitiva es un conjunto de acciones ofensivas o defensivas para lograr una posición ventajosa; busca una <b>ventaja competitiva sostenible</b> y mayor rentabilidad. Se diferencian por la ventaja que generan y el ámbito en el que compiten.</p>
  <table><tr><th>Estrategia</th><th>Descripción</th><th>Ejemplo</th></tr>
  <tr><td><b>Liderazgo en costos</b></td><td>Ofrecer al menor precio posible</td><td>Supermercados Día%</td></tr>
  <tr><td><b>Diferenciación</b></td><td>Destacar por calidad o innovación</td><td>Arcor con productos premium</td></tr>
  <tr><td><b>Enfoque (segmentación)</b></td><td>Atender un nicho específico</td><td>Yerba orgánica para exportación</td></tr></table>`,
  k: ['Pregunta 32 de la guía.', 'Costos y diferenciación → todo el mercado; enfoque → un segmento.'],
  q: [['U2B', 27, 'Porter describe tres estrategias competitivas genéricas, que se diferencian en función de la ventaja competitiva que generan y el ámbito en el que compiten']],
  rel: ['porter-5f', 'cadena-valor', 'estrategia-tipos'] });

m.c({ id: 'foda', t: 'Análisis FODA',
  r: 'Herramienta de diagnóstico que cruza Fortalezas y Debilidades (internas, controlables) con Oportunidades y Amenazas (externas, del entorno) para decidir de acuerdo con los objetivos.',
  d: `<ul><li><b>Fortalezas (internas):</b> capacidades especiales que dan una posición privilegiada (recursos, habilidades, actividades que salen bien).</li>
  <li><b>Oportunidades (externas):</b> factores favorables del entorno que permiten ventajas competitivas.</li>
  <li><b>Debilidades (internas):</b> factores que dan una posición desfavorable (recursos o habilidades que faltan).</li>
  <li><b>Amenazas (externas):</b> situaciones del entorno que pueden atentar incluso contra la permanencia.</li></ul>
  <p><b>Utilidad:</b> obtener un diagnóstico preciso de la situación actual para tomar decisiones coherentes con objetivos y políticas; integrar los cuatro factores permite formular estrategias realistas. FODA es un acrónimo.</p>
  <p><b>Error frecuente</b> (aparece en el FODA del TP2): poner como fortaleza algo externo ("aumento de interés de los consumidores" es una <b>oportunidad</b>) o como oportunidad algo interno ("imagen de marca renovada" es una <b>fortaleza</b>).</p>`,
  k: ['Preguntas 33 y 34 de la guía.', 'F y D = internas. O y A = externas.', 'El PESTEL y las 5 fuerzas alimentan O y A; la cadena de valor alimenta F y D.', 'TP Integrador, etapa 2: al menos 3 de cada uno.'],
  q: [['U2B', 29, 'Es una herramienta que permite conformar un cuadro de la situación actual del objeto de estudio'], ['U2B', 33, null]],
  rel: ['estrategias-foda', 'pestel', 'porter-5f', 'cadena-valor', 'adm-estrategica'] });

m.c({ id: 'estrategias-foda', t: 'Estrategias del FODA: ofensivas, defensivas, adaptativas y de supervivencia',
  r: 'FO ofensivas (fortalezas para aprovechar oportunidades), FA defensivas (fortalezas contra amenazas), DO adaptativas (corregir debilidades aprovechando oportunidades) y DA de supervivencia (minimizar debilidades y amenazas).',
  d: `<table><tr><th></th><th>Oportunidades</th><th>Amenazas</th></tr>
  <tr><th>Fortalezas</th><td><b>FO · Ofensivas</b> (de crecimiento): unir puntos fuertes internos y externos para crecer. Ej.: líderes con demanda en alza → promoción y ventas agresivas.</td><td><b>FA · Defensivas</b> (reactivas): usar fortalezas ante amenazas. Ej.: si baja la demanda → bajar precios o lanzar productos.</td></tr>
  <tr><th>Debilidades</th><td><b>DO · Adaptativas</b>: modificar debilidades internas aprovechando oportunidades. Ej.: mejorar una mala atención al cliente porque el mercado la valora.</td><td><b>DA · Supervivencia</b>: debilidades + amenazas; reposicionarse. Ej.: estrategias de fidelización o retorno de clientes.</td></tr></table>`,
  e: 'TP2 (cremas para la piel). <b>FO:</b> aprovechar el auge del cuidado estético con precios bajos y calidad: línea juvenil en envases sustentables con campaña en redes. <b>DA:</b> ante marcas nuevas y problemas de importación, con poca expansión y poca confianza: proveedores nacionales alternativos y muestras gratis en puntos clave para generar confianza.',
  k: ['Pregunta 35 de la guía.', 'FO ofensiva · FA defensiva · DO adaptativa · DA supervivencia.'],
  q: [['U2B', 35, 'Hay cuatro tipos de estrategias que podemos llevar a cabo una vez hayamos completado todos los datos dentro de un análisis FODA.'], ['U2B', 36, null]],
  rel: ['foda', 'estrategia-tipos'] });

m.c({ id: 'estrategia-tipos', t: 'Estrategia: concepto, objetivos y tipos (corporativa, de negocios, funcional)',
  r: 'La estrategia revela el propósito de la organización en objetivos de largo plazo, programas y prioridades de recursos, y busca una ventaja sostenible. Tipos: corporativa (¿en qué negocios estamos?), de negocios (¿cómo competimos en cada uno?) y funcional (¿cómo apoya cada área?).',
  d: `<p><b>La estrategia:</b> determina el propósito en objetivos de largo plazo; selecciona los negocios en que participar; busca ventaja sostenible respondiendo a O/A y F/D; expresa el propósito estratégico.</p>
  <table><tr><th>Tipo</th><th>Pregunta</th><th>Quién</th><th>Ejemplos</th></tr>
  <tr><td><b>Corporativa</b></td><td>¿Qué tipo de negocios somos?</td><td>CEO, directorio</td><td>Crecimiento: internacionalización, diversificación, franquicias, alianzas</td></tr>
  <tr><td><b>De negocios</b> (empresarial)</td><td>¿Cómo competimos en cada unidad de negocio?</td><td>Gerentes de unidades de negocio</td><td>Retener clientes, mejorar servicio, vender productos nuevos</td></tr>
  <tr><td><b>Funcional</b></td><td>¿Cómo apoya cada área la estrategia de negocio?</td><td>Gerentes de marketing, finanzas, RRHH, producción</td><td>Eficiencia, calidad, innovación, satisfacer clientes</td></tr></table>`,
  k: ['3 niveles de estrategia, en espejo con los niveles de planeamiento.'],
  q: [['U2B', 37, 'Determina y revela el propósito de la organización en términos de objetivos a largo plazo, programas de acción y prioridades de asignación de recursos.'], ['U2B', 41, null]],
  rel: ['estrategias-genericas', 'tipos-planes', 'niveles-planes'] });

/* ---------- Herramientas digitales ---------- */
m.c({ id: 'big-data', t: 'Big Data',
  r: 'Análisis de enormes volúmenes de datos (estructurados y no estructurados) que superan las herramientas tradicionales, para descubrir patrones y fundamentar decisiones; pasa de la intuición a la evidencia.',
  a: 'Mayer-Schönberger y Cukier (2013) · Davenport (2014)',
  d: `<p><b>Las 3 V:</b> <b>Volumen</b> (enormes cantidades), <b>Velocidad</b> (procesamiento en tiempo real), <b>Variedad</b> (ventas, redes sociales, sensores).</p>
  <p><b>Componentes:</b> fuentes de datos internas y externas; herramientas analíticas; interpretación estratégica.</p>
  <p>Mayer-Schönberger y Cukier: cambio cultural hacia lo cuantitativo. Davenport: nuevo paradigma de gestión. "El valor no está en acumular datos, sino en interpretarlos."</p>`,
  e: 'Mercado Libre recomienda productos según compras previas. Productores yerbateros usan sensores y datos climáticos para planificar cosechas.',
  k: ['Volumen · Velocidad · Variedad.', 'De la intuición a la evidencia.'],
  q: [['U2B', 43, 'El Big Data se refiere al análisis de grandes volúmenes de datos, estructurados y no estructurados, que superan la capacidad de las herramientas tradicionales'], ['U1A', 32, 'El valor no está en acumular datos, sino en interpretarlos y transformarlos en conocimiento útil para la acción.']],
  rel: ['business-intelligence', 'ia-gestion', 'people-analytics', 'tec-disruptivas'] });

m.c({ id: 'business-intelligence', t: 'Business Intelligence (BI)',
  r: 'Conjunto de procesos, tecnologías y herramientas que convierten datos en información útil (informes, análisis, visualizaciones) para la toma de decisiones.',
  a: 'Turban et al. (2011) · Sharda et al. (2018)',
  d: `<p><b>Rasgos:</b> visualización clara, apoyo en tiempo real, accesible para distintos niveles.</p>
  <p><b>Componentes:</b> herramientas de reporting, análisis de tendencias, cuadros de mando integrales.</p>
  <p>Turban: apoyo a la estrategia. Sharda: decisiones ágiles. Detecta tendencias y evalúa desempeño.</p>`,
  e: 'Una pyme de alimentos controla las ventas por sucursal con BI (ej. de reporte: ventas mensuales por sucursal y producto vs. el mismo mes del año anterior).',
  k: ['Big Data = los datos; BI = convertirlos en información; dashboard = mostrarla.'],
  q: [['U2B', 45, 'El Business Intelligence (BI) es un conjunto de procesos, tecnologías y herramientas que convierten datos en información útil para la toma de decisiones']],
  rel: ['big-data', 'dashboards', 'informacion'] });

m.c({ id: 'dashboards', t: 'Dashboards (tableros de control) y análisis en tiempo real',
  r: 'Herramientas visuales que integran indicadores clave (KPI) en un solo panel para monitorear el desempeño en tiempo real y detectar desvíos rápidamente.',
  a: 'Eckerson (2010) · Few (2013)',
  d: `<p><b>Rasgos:</b> visualización gráfica (gráficos, semáforos), interactividad, actualización constante.</p>
  <p><b>Componentes:</b> KPI, fuentes de datos integradas, panel único accesible.</p>
  <p>Eckerson: rol en la estrategia operativa. Few: función pedagógica de comunicar resultados. Herramientas: Excel, Power BI, Google Data Studio.</p>
  <p>En la U5 son <b>tecnologías de control digital</b>: permiten comparar resultados contra estándares y detectar desvíos temprano; su éxito depende de elegir indicadores relevantes.</p>`,
  e: 'Supermercado de Posadas que monitorea stock y ventas diarias. Pyme cuyo dashboard muestra ventas promedio de 55 u/día vs. meta de 60 → reforzar campañas digitales.',
  k: ['Convierten información en alertas inmediatas.', 'Ventajas (TP5): tiempo real, detección temprana de desvíos, decisiones basadas en evidencia, acceso para todos.'],
  q: [['U2B', 47, 'Los dashboards o tableros de control son herramientas visuales que integran indicadores clave (KPI) en un solo panel'], ['U5', 36, null], ['U5', 37, null]],
  rel: ['kpi', 'business-intelligence', 'control-digital'] });

m.c({ id: 'kpi', t: 'KPI (indicadores clave de desempeño)',
  r: 'Métricas cuantitativas que miden el progreso hacia un objetivo estratégico; deben estar alineadas a la estrategia y cumplir SMART.',
  d: `<p><b>Para qué:</b> medir el rendimiento, facilitar decisiones, enfocar y priorizar, identificar tendencias.</p>
  <p><b>Buen KPI:</b> medible y cuantificable, específico, relevante, oportuno.</p>
  <p><b>Ejemplos en una pyme:</b> ventas mensuales, nivel de stock, tiempo de entrega, clientes recurrentes, costo por unidad, tasa de reclamos.</p>
  <p><b>Fórmulas (U5):</b></p><ul>
  <li><b>Ausentismo %</b> = ausencias × 100 / jornadas planificadas → 80 × 100 / 1.600 = <b>5%</b>.</li>
  <li><b>Productividad</b> = unidades producidas / empleados → 20.000 / 50 = <b>400 u/empleado</b>.</li>
  <li><b>Ventas promedio</b> = ventas totales / días → 275 / 5 = <b>55 u/día</b> (vs. meta 60).</li></ul>`,
  k: ['"Un KPI no es cualquier dato: debe estar alineado a la estrategia."', 'Calculadoras en la sección Práctica.'],
  q: [['U2B', 49, 'Un KPI no es cualquier dato: debe estar alineado a la estrategia y servir como guía para la toma de decisiones.'], ['U5', 38, 'Un KPI (Key Performance Indicator) es una métrica cuantitativa que mide el progreso hacia un objetivo estratégico específico.'], ['U5', 39, null]],
  rel: ['dashboards', 'smart', 'okr', 'proceso-control', 'people-analytics'] });

m.c({ id: 'erp', t: 'ERP (Enterprise Resource Planning)',
  r: 'Sistema de planificación de recursos que integra todas las áreas de la empresa en una sola plataforma con base de datos centralizada: todos trabajan con la misma información en tiempo real.',
  a: 'Monk y Wagner (2012) · Davenport (1998)',
  d: `<p><b>Propósito:</b> mejorar la coordinación y evitar duplicaciones. Davenport lo llama la "columna vertebral" de la gestión.</p>
  <p><b>Dimensiones:</b> integración total (finanzas, RRHH, producción, logística), estandarización de datos, escalabilidad.</p>
  <p><b>Elementos:</b> módulos funcionales, base de datos centralizada, interfaz unificada.</p>
  <p>Monk y Wagner: herramienta tecnológica. Davenport: transformación organizacional.</p>`,
  e: 'Una empresa tealera usa ERP para pagos a productores, inventarios y exportación con información unificada.',
  k: ['Integra áreas, evita duplicaciones, información única.', 'TP2: dos beneficios de implementar un ERP.'],
  q: [['U2B', 51, 'El ERP asegura que toda la empresa trabaje con la misma información en tiempo real.']],
  rel: ['business-intelligence', 'transformacion-digital'] });

m.c({ id: 'casos-digitales', t: 'Casos reales: Mercado Libre y Amazon',
  r: 'Mercado Libre (Big Data para personalizar, dashboards logísticos, BI comercial) y Amazon (recomendaciones, IA para demanda y logística, ERP integrado) muestran la tecnología como base de la estrategia.',
  d: `<p><b>Mercado Libre:</b> Big Data para personalizar la experiencia; dashboards para monitorear logística; BI para decisiones comerciales ágiles.</p>
  <p><b>Amazon:</b> Big Data para recomendar productos; IA y simulación para planificar demanda y logística; ERP que conecta inventario, proveedores y clientes.</p>
  <p><b>Conclusión:</b> FODA, 5 fuerzas y cadena de valor siguen siendo el marco, pero deben complementarse con herramientas digitales para anticipar y adaptarse rápido.</p>`,
  k: ['Las pymes necesitan herramientas digitales además de las tradicionales (TP2).'],
  q: [['U2B', 55, 'estos enfoques deben complementarse con soluciones digitales como Big Data, Business Intelligence, dashboards y ERP']],
  rel: ['big-data', 'erp', 'dashboards'] });
})();
