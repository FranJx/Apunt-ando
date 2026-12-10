/* UNIDAD 5 — El control en la organización */
(function () {
const m = MATERIA('payo');

m.unidad({
  id: 'u5', n: 5, t: 'El control en la organización',
  sub: 'La cuarta función del proceso administrativo: medir, comparar con lo planificado y corregir. Sistema y proceso de control, niveles, tipos, instrumentos (Pareto, Gantt, punto de equilibrio, presupuesto, benchmarking), mejora continua, control estratégico, SROI, dashboards, KPI y ética.',
  fuentes: ['U5', 'TP5'],
  intro: '<p>El control <b>cierra el ciclo</b> del proceso administrativo y lo reinicia: compara lo que pasó con lo que se planificó (U2) y corrige. Sin planes no hay control, y sin control los planes no garantizan nada.</p><p><b>Lo que más se evalúa:</b> definición (De Zuani, Koontz y Weihrich, Robbins y Coulter), los 4 elementos del sistema, los 5 canales, las 6 fases del proceso, los 3 niveles, los 3 tipos según el momento, y los ejercicios numéricos (punto de equilibrio, Pareto, KPI de ausentismo y productividad, SROI). Usá las calculadoras de la sección <b>Práctica</b>.</p>',
  temas: [
    { t: 'Concepto e importancia', items: ['control-def', 'naturaleza-control', 'importancia-control'] },
    { t: 'Sistema y proceso de control', items: ['sistema-control', 'canales-control', 'proceso-control', 'niveles-control', 'tipos-control'] },
    { t: 'Instrumentos de control', items: ['instrumentos-control', 'pareto', 'diagrama-arbol', 'punto-equilibrio', 'control-presupuestario', 'benchmarking', 'principios-control'] },
    { t: 'Control, mejora continua y sostenibilidad', items: ['mejora-continua', 'control-estrategico', 'sroi'] },
    { t: 'Control digital y ético', items: ['control-digital', 'etica-control'] }
  ]
});

m.c({ id: 'control-def', t: 'Concepto de control',
  r: 'Proceso de supervisar las actividades para garantizar que se realicen según lo planeado y corregir cualquier desviación significativa; esencialmente, medir y corregir.',
  a: 'De Zuani (2005) · Koontz y Weihrich (2007) · Robbins y Coulter (2014)',
  d: `<p>En lenguaje corriente, control = corroboración, examen, verificación, inspección, supervisión. En administración, controlar implica la <b>medición y posterior corrección</b> de las actividades para alinearlas con planes y objetivos.</p>
  <table><tr><th>Autor</th><th>Definición</th></tr>
  <tr><td>De Zuani (2005)</td><td>Conjunto de actividades que tiene como objetivo hacer realidad una serie de hechos deseados.</td></tr>
  <tr><td>Koontz y Weihrich (2007)</td><td>Medición y corrección del desempeño para garantizar que se logren los objetivos y los planes.</td></tr>
  <tr><td>Robbins y Coulter (2014)</td><td>Proceso de supervisar las actividades para que se realicen según lo planeado y corregir cualquier desviación significativa.</td></tr></table>`,
  k: ['Pregunta 46 de la guía (concepto, naturaleza, importancia, elementos).', 'Palabras clave: medir, comparar, corregir.', 'Cuarta función del proceso administrativo.'],
  q: [['U5', 3, 'controlar implica esencialmente la medición y posterior corrección de las actividades de la organización'], ['U5', 4, 'es el proceso que consiste en supervisar las actividades para garantizar que se realicen según lo planeado y corregir cualquier desviación significativa']],
  rel: ['naturaleza-control', 'proceso-control', 'planeamiento-def', 'proceso-adm', 'fayol-proceso'] });

m.c({ id: 'naturaleza-control', t: 'Naturaleza del control',
  r: 'El control supone la existencia de objetivos y planes: no se puede controlar sin planes que definan lo que debe hacerse. Verifica si la ejecución está acorde con lo planificado.',
  a: 'De Zuani (2005)',
  d: `<p>Planeamiento y control son <b>gemelos</b>: el plan fija el estándar, el control lo compara con la realidad. Cuanto más completos, definidos y coordinados sean los planes y más largo su período, <b>más complejo</b> será el control.</p>`,
  k: ['Sin planes no hay control.', 'Planes más complejos → control más complejo.'],
  q: [['U5', 5, 'no se puede controlar sin que haya planes que definan lo que debe hacerse.']],
  rel: ['control-def', 'planeamiento-def', 'importancia-planeamiento'] });

m.c({ id: 'importancia-control', t: 'Importancia del control: tres razones',
  r: '1) Los objetivos no garantizan por sí solos que se hagan las actividades; 2) permite dar facultades de decisión a los empleados con retroalimentación; 3) protege a la organización y al lugar de trabajo.',
  d: `<ol><li><b>Verificar el cumplimiento:</b> los objetivos orientan la planificación, pero no aseguran que se hayan realizado las actividades necesarias.</li>
  <li><b>Facultar a los empleados:</b> se puede delegar sin temer errores, porque el control da información y retroalimentación sobre su desempeño (relación con el empowerment).</li>
  <li><b>Proteger</b> la organización y el lugar físico ante acontecimientos que puedan dañarlos (robos, accidentes, desastres).</li></ol>`,
  k: ['Tres razones: planeación, facultar a empleados, protección.'],
  q: [['U5', 6, 'La segunda razón que hace importante al control es la de dar facultades de decisión a los empleados y no temer que se equivoquen']],
  rel: ['control-def', 'empowerment'] });

m.c({ id: 'sistema-control', t: 'Elementos del sistema de control',
  r: 'Cuatro componentes: característica o atributo a controlar, sensor, red de comunicación y centro de control.',
  d: `<ol><li><b>Atributo a controlar:</b> algo de lo esencial del sistema (operaciones, recursos o personas).</li>
  <li><b>Sensor:</b> instrumento que reacciona ante el comportamiento del atributo y lo comunica.</li>
  <li><b>Red de comunicación:</b> une al sensor con el centro de control.</li>
  <li><b>Centro de control:</b> persona o instrumento que compara lo recibido con la norma o parámetro fijado.</li></ol>`,
  e: 'Control de stock: atributo = unidades en depósito; sensor = lector de códigos o recuento; red = sistema/ERP; centro de control = el encargado que compara con el stock mínimo (TP5: 50 unidades vs. mínimo de 100 → reponer).',
  k: ['A-S-R-C: Atributo, Sensor, Red, Centro.', 'Visión sistémica (TGS: entrada, proceso, salida, retroalimentación).'],
  q: [['U5', 7, 'Un sistema de control tiene cuatro elementos o componentes']],
  rel: ['canales-control', 'elementos-sistema', 'control-def'] });

m.c({ id: 'canales-control', t: 'Canales de comunicación para el control',
  r: 'Contacto personal, unidades de organización especializadas (auditoría), control jerárquico, control informal y control funcional.',
  d: `<ol><li><b>Contacto personal:</b> inspección ocular, visitas rutinarias o sorpresivas.</li>
  <li><b>Unidades especializadas:</b> continúan el control cuando la empresa crece y el jefe no puede ir en persona → <b>auditorías</b>.</li>
  <li><b>Control jerárquico:</b> cada superior recibe novedades de sus subordinados y prepara medidas correctivas (razón de ser de la jefatura).</li>
  <li><b>Control informal:</b> información que no fluye por canales estructurados pero anticipa actitudes o reacciones.</li>
  <li><b>Control funcional:</b> departamentos de servicio (contaduría, sistemas, personal) cuya función es recopilar y transmitir información para el control.</li></ol>`,
  k: ['5 canales.', 'Funcional ≠ jerárquico: el funcional es un área de servicio que procesa información.'],
  q: [['U5', 8, 'Existen cinco tipos de canales a través de los cuales fluye la información para el control'], ['U5', 9, null]],
  rel: ['sistema-control', 'com-organizacional', 'org-formal-informal'] });

m.c({ id: 'proceso-control', t: 'Proceso básico de control (ciclo de control, 6 fases)',
  r: '1) Establecer normas y estándares; 2) medir el desempeño real; 3) comparar; 4) identificar desviaciones; 5) analizar las causas; 6) tomar medidas correctivas.',
  d: `<ol><li><b>Establecer normas y estándares de desempeño:</b> los estándares expresan los objetivos de la planificación; orientan y sirven para evaluar.</li>
  <li><b>Medir el desempeño real:</b> requiere un sistema de información.</li>
  <li><b>Comparar</b> estándar vs. desempeño real.</li>
  <li><b>Identificar desviaciones</b> en cada indicador.</li>
  <li><b>Analizar las causas</b> de la desviación.</li>
  <li><b>Tomar medidas correctivas:</b> diagnóstico y ajuste donde sea necesario.</li></ol>`,
  e: 'TP5 · Ausentismo: estándar ≤ 5%; medición: 60 ausencias / (40 empleados × 20 días) = 7,5%; comparación: 7,5% > 5%; desvío: +2,5 puntos; causas: encuesta, revisar clima, carga, salud; corrección: plan de bienestar, flexibilidad, seguimiento mensual.',
  k: ['Pregunta 47 de la guía.', 'Mnemotecnia: "Estándar → Medir → Comparar → Desvío → Causa → Corregir".', 'No confundir con las 4 fases del proceso administrativo.'],
  q: [['U5', 10, 'La función de control como un proceso, también denominado “ciclo de control”, el cual se puede resumir en un modelo de seis fases'], ['U5', 11, null]],
  rel: ['control-def', 'kpi', 'objetivos', 'mejora-continua', 'sistema-control'] });

m.c({ id: 'niveles-control', t: 'Niveles de control: estratégico, táctico y operativo',
  r: 'Estratégico (institucional, monitorización, largo plazo, toda la organización), táctico (intermedio, influencia, mediano plazo, cada unidad) y operativo (supervisión, corto plazo, cada tarea).',
  d: `<table><tr><th>Nivel</th><th>Control como…</th><th>Contenido</th><th>Tiempo</th><th>Amplitud</th></tr>
  <tr><td><b>Institucional → Estratégico</b></td><td>Monitorización</td><td>Genérico y sintético: si políticas, metas y planes son los más convenientes</td><td>Largo plazo</td><td>Toda la organización como sistema</td></tr>
  <tr><td><b>Intermedio → Táctico</b></td><td>Influencia</td><td>Menos genérico: eficiencia de cada sector y aporte de los productos a las ganancias</td><td>Mediano plazo</td><td>Cada unidad o conjunto de recursos</td></tr>
  <tr><td><b>Operacional → Operativo</b></td><td>Supervisión</td><td>Detallado y analítico: cumplimiento de las instrucciones</td><td>Corto plazo</td><td>Cada tarea u operación</td></tr></table>`,
  e: 'TP5: evaluar el cumplimiento de la misión en 5 años → estratégico. Controlar ventas trimestrales de un área → táctico. Revisar la puntualidad diaria de un operario → operativo.',
  k: ['Espejo de los niveles de planeamiento (U2).', 'Monitorización · Influencia · Supervisión.'],
  q: [['U5', 12, 'Control como sinónimo de monitorización'], ['U5', 13, 'Control como sinónimo de supervisión.']],
  rel: ['niveles-planes', 'tipos-control', 'control-estrategico'] });

m.c({ id: 'tipos-control', t: 'Tipos de control según el momento: preventivo, concurrente y de retroalimentación',
  r: 'Preventivo (antes: anticipa el problema), concurrente o concomitante (durante: corrige antes de que sea costoso) y de retroalimentación (después: el daño ya está hecho, a veces es el único posible).',
  d: `<table><tr><th>Tipo</th><th>Cuándo</th><th>Ventaja / desventaja</th><th>Ejemplo</th></tr>
  <tr><td><b>Preventivo</b> (preliminar)</td><td>Antes</td><td>Previene en vez de corregir</td><td>Mantenimiento preventivo de máquinas; revisar materia prima al recibirla</td></tr>
  <tr><td><b>Concurrente</b> (concomitante)</td><td>Durante</td><td>Corrige antes de que sea costoso o peligroso</td><td>Supervisor que observa la línea de producción; monitoreo en tiempo real</td></tr>
  <tr><td><b>Retroalimentación</b></td><td>Después</td><td>El problema ya existe y el daño está hecho; a veces es el único disponible</td><td>Encuesta de satisfacción; estados contables del año</td></tr></table>`,
  k: ['Pregunta 48 de la guía; 7 y 8 del repaso de U5.', 'Antes · Durante · Después.', 'El control presupuestario relaciona los tres.'],
  q: [['U5', 14, 'De acuerdo al momento en que se efectúan existen distintos tipos de control']],
  rel: ['proceso-control', 'control-presupuestario', 'niveles-control'] });

m.c({ id: 'instrumentos-control', t: 'Instrumentos de control (visión general)',
  r: 'Diagrama de Pareto, diagrama del árbol, gráfico de Gantt, punto de equilibrio, control presupuestario y benchmarking; buscan generar mejora continua.',
  d: `<ul><li><b>Pareto:</b> qué pocas causas explican la mayoría de los desvíos (80/20).</li><li><b>Árbol:</b> todas las actividades necesarias para un objetivo.</li><li><b>Gantt:</b> actividades en una línea de tiempo.</li><li><b>Punto de equilibrio:</b> nivel sin ganancias ni pérdidas.</li><li><b>Control presupuestario:</b> plan en números vs. lo real.</li><li><b>Benchmarking:</b> comparar con las mejores prácticas.</li></ul>`,
  k: ['Pregunta 49 de la guía.', 'Gantt (U1, modelo clásico) también es instrumento de control.'],
  q: [['U5', 15, 'Algunos de los instrumentos de control para generar una mejora continua en la administración de una organización son los siguientes']],
  rel: ['pareto', 'diagrama-arbol', 'gantt', 'punto-equilibrio', 'control-presupuestario', 'benchmarking'] });

m.c({ id: 'pareto', t: 'Diagrama de Pareto (gráfico ABC, regla 80/20)',
  r: 'Relaciona causas con desviaciones para identificar las pocas causas que provocan la mayor parte de los efectos; se ordenan las categorías de mayor a menor frecuencia y se calcula el porcentaje acumulado.',
  a: 'Vilfredo Pareto (principio) · aplicado a la calidad por Juran',
  d: `<p><b>Pasos:</b> 1) listar categorías de problemas y su frecuencia; 2) ordenarlas de mayor a menor; 3) calcular frecuencia relativa (% del total); 4) calcular el % acumulado; 5) atacar las categorías que suman aproximadamente el 80%.</p>
  <table><tr><th>Queja (Hard Rock Hotel, Bali)</th><th>Frec.</th><th>%</th><th>% acum.</th></tr>
  <tr><td>Servicio a la habitación</td><td>54</td><td>72%</td><td>72%</td></tr>
  <tr><td>Demoras en el registro de entrada</td><td>12</td><td>16%</td><td>88%</td></tr>
  <tr><td>Horario de la pileta</td><td>4</td><td>5,33%</td><td>93,33%</td></tr>
  <tr><td>Minibar</td><td>3</td><td>4%</td><td>97,33%</td></tr>
  <tr><td>Varios</td><td>2</td><td>2,67%</td><td>100%</td></tr></table>
  <p>Conclusión: atacando servicio a la habitación y registro se reducen las quejas en más del 80%.</p>`,
  k: ['Pocas causas → la mayoría de los efectos.', 'Ordenar de mayor a menor + % acumulado.', 'Calculadora en Práctica.'],
  q: [['U5', 15, 'la mayor parte de los efectos son provocados por un número reducido de causas.'], ['U5', 16, null], ['U5', 17, null], ['U5', 18, 'El hotel debe enfocar sus esfuerzos para solucionar estos dos problemas y logrará reducir sus quejas en más del 80 %.']],
  rel: ['instrumentos-control', 'tqm', 'mejora-continua'] });

m.c({ id: 'diagrama-arbol', t: 'Diagrama del árbol',
  r: 'Imitando un árbol, muestra todas las actividades necesarias para lograr un objetivo, con sus estructuras e interrelaciones; ayuda a organizar un trabajo programado en detalle.',
  d: `<p>Del objetivo general (tronco) se desprenden metas y de ellas las actividades concretas (ramas). Contribuye al aprendizaje y a la comunicación.</p>`,
  k: ['Desagregar un objetivo en actividades.'],
  q: [['U5', 19, 'muestra todas las actividades que son necesarias para llevar a cabo una actividad o logro de un objetivo.']],
  rel: ['instrumentos-control', 'gantt'] });

m.c({ id: 'punto-equilibrio', t: 'Punto de equilibrio',
  r: 'Nivel de producción y venta en el que la organización no gana ni pierde (umbral de equilibrio): PE = CF / (PVU − CVU).',
  d: `<p><b>Fórmula:</b> <code>PE (unidades) = Costos fijos / (Precio de venta unitario − Costo variable unitario)</code>. El denominador es la <b>contribución marginal unitaria</b>.</p>
  <p><b>Martens Manufactura</b> (cuello de botella, dos propuestas, ingreso $20 por unidad):</p>
  <ul><li><b>A:</b> CF $50.000, CVU $12 → 50.000 / (20 − 12) = 50.000 / 8 = <b>6.250 unidades</b>.</li>
  <li><b>B:</b> CF $70.000, CVU $10 → 70.000 / (20 − 10) = 70.000 / 10 = <b>7.000 unidades</b>.</li></ul>
  <p>A llega antes al equilibrio; B tiene mayor contribución por unidad, así que con volúmenes altos puede convenir más (se igualan en 10.000 unidades).</p>`,
  e: 'TP5 · AgroVerde: precio = 24.000.000 / 20.000 = $1.200; CVU $600; CF $4.000.000 → PE = 4.000.000 / 600 ≈ 6.667 unidades.',
  k: ['PE = CF / (PVU − CVU).', 'Calculadora en Práctica.'],
  q: [['U5', 21, 'Es una herramienta de control que muestra aquel nivel de producción y comercialización en donde la organización no obtiene ni ganancias ni pérdidas.'], ['U5', 23, 'Punto de Equilibrio (PEQ) = CF / (PVU – CVU)'], ['U5', 25, null]],
  rel: ['instrumentos-control', 'control-presupuestario'] });

m.c({ id: 'control-presupuestario', t: 'Control presupuestario',
  r: 'El presupuesto es un plan expresado en números; el control presupuestario compara lo presupuestado con lo real y relaciona el control preliminar, el concurrente y el de retroalimentación.',
  d: `<p>Es el puente entre la última etapa del planeamiento (convertir planes en presupuestos) y el control. Muy usado en organizaciones de países desarrollados.</p>`,
  e: 'Presupuesto de sueldos del primer semestre: $6.800.000; si al cierre de marzo se gastó el 60%, el desvío obliga a analizar causas (horas extra, nuevas contrataciones).',
  k: ['Integra los tres tipos de control.', 'Presupuesto = tipo de plan (U2).'],
  q: [['U5', 27, 'El presupuesto es un plan expresado en números.']],
  rel: ['tipos-planes', 'proceso-planeamiento', 'tipos-control', 'instrumentos-control'] });

m.c({ id: 'benchmarking', t: 'Benchmarking',
  r: 'Búsqueda de las mejores prácticas entre competidores y no competidores para tomarlas como modelo y lograr un desempeño superior; los niveles de excelencia detectados se usan como estándar.',
  d: `<p>Implica detectar distintos niveles de excelencia, usarlos como <b>estándar</b> y medir y comparar el propio desempeño.</p>`,
  e: 'Una aerolínea compara sus tiempos de carga con los boxes de Fórmula 1 (no competidor) para reducir el tiempo en tierra.',
  k: ['También con NO competidores.', 'Fija estándares (fase 1 del proceso de control).'],
  q: [['U5', 28, 'es la búsqueda de las mejores prácticas entre competidores y no competidores con la intención de tomarlas como modelo para lograr un desempeño superior']],
  rel: ['instrumentos-control', 'proceso-control', 'mejora-continua'] });

m.c({ id: 'principios-control', t: 'Principios de un control efectivo',
  r: 'Armonización con la planificación, oportunidad, análisis costo-beneficio y claridad (Robbins y Coulter); además precisión, objetividad, orientación a puntos críticos y consistencia con la cultura (Chiavenato; Robbins y Judge).',
  a: 'Robbins y Coulter (2022) · Chiavenato (2020) · Robbins y Judge (2019)',
  d: `<ul><li><b>Armonización con la planificación:</b> alineado con los planes; permite comparaciones objetivas.</li>
  <li><b>Oportunidad:</b> corregir en el momento justo.</li>
  <li><b>Costo–beneficio:</b> el beneficio del control debe superar su costo.</li>
  <li><b>Claridad:</b> objetivos y procedimientos comprensibles para todos.</li>
  <li><b>Precisión:</b> información exacta.</li>
  <li><b>Objetividad:</b> datos verificables, no juicios personales.</li>
  <li><b>Orientación a puntos críticos:</b> concentrar recursos donde más impacta.</li>
  <li><b>Consistencia con la cultura organizacional:</b> para lograr aceptación interna.</li></ul>`,
  k: ['Pregunta 49 de la guía.', '8 principios en total.', 'Relacionar con las características de la información (Stair y Reynolds).'],
  q: [['U5', 29, 'Análisis costo–beneficio: el beneficio del control debe superar el costo de implementarlo.'], ['U5', 30, null]],
  rel: ['informacion', 'cultura-org', 'etica-control'] });

m.c({ id: 'mejora-continua', t: 'Control y mejora continua: ciclo PDCA (Deming)',
  r: 'La mejora continua perfecciona procesos de manera constante mediante el ciclo PDCA (Planificar–Hacer–Verificar–Actuar); requiere la participación de todos y convierte al control en aprendizaje.',
  a: 'W. Edwards Deming (1986) · Robbins y Judge (2019)',
  d: `<ul><li><b>P – Planificar:</b> objetivo y plan de mejora.</li><li><b>D – Hacer:</b> ejecutar (a pequeña escala).</li><li><b>C – Verificar:</b> medir y comparar resultados (aquí está el control).</li><li><b>A – Actuar:</b> estandarizar lo que funcionó o corregir, y volver a empezar.</li></ul>
  <p><b>Implica:</b> cambio cultural (mentalidad de innovación permanente) y responsabilidad compartida (el control como tarea colectiva).</p>`,
  e: 'Una pyme reduce reclamos: planifica bajar del 8% al 4%, cambia el embalaje en un lote, verifica que los reclamos bajaron al 5%, adopta el cambio y ajusta el transporte en el siguiente ciclo.',
  k: ['Pregunta 50 de la guía; 14 del repaso de U5: PDCA ↔ control.', 'Se conecta con TQM (U1) y las estructuras ágiles (U3).'],
  q: [['U5', 32, 'Deming (1986) propone el ciclo PDCA (Planificar–Hacer– Verificar–Actuar) como metodología para perfeccionar procesos de manera constante.']],
  rel: ['tqm', 'proceso-control', 'estructuras-agiles', 'benchmarking'] });

m.c({ id: 'control-estrategico', t: 'Control estratégico y sostenibilidad (ESG)',
  r: 'Garantiza que los planes se mantengan alineados con la visión de largo plazo y los valores; trasciende lo financiero incluyendo variables sociales y ambientales (indicadores ESG).',
  a: 'Robbins y Coulter (2022) · Chiavenato (2020)',
  d: `<p>Medir lo social y ambiental fortalece la <b>legitimidad</b> (Chiavenato) y la competitividad responsable; un buen sistema permite anticipar riesgos y ajustar la gestión proactivamente.</p>
  <p><b>ESG</b> (Environmental, Social, Governance): estándares de desempeño en sostenibilidad y responsabilidad social. En una pyme: consumo de agua o energía, residuos, accidentes laborales, horas de capacitación, transparencia.</p>
  <p><b>Cálculo de reducción:</b> (valor inicial − valor final) / valor inicial × 100.</p>`,
  e: 'Empresa de transporte: CO₂ de 1.200 a 1.000 t → (1.200 − 1.000) / 1.200 = 16,7% de reducción. TP5 · AgroVerde: agua de 10.000 a 8.500 litros → 15%.',
  k: ['Se vincula con la pregunta 50 de la guía (evaluación del desempeño).', 'Preguntas 11 y 12 del repaso de U5.'],
  q: [['U5', 34, 'El control estratégico (strategic control) busca garantizar que los planes de la organización se mantengan alineados con la visión de largo plazo y los valores corporativos.']],
  rel: ['sroi', 'rse', 'ods', 'gobernanza', 'niveles-control', 'planeamiento-estrategico'] });

m.c({ id: 'sroi', t: 'SROI (Retorno Social de la Inversión)',
  r: 'Traduce en términos monetarios los beneficios sociales o ambientales generados: SROI = valor social generado / inversión.',
  a: 'GRI (2021) · Robbins y Judge (2019)',
  d: `<p>Ofrece evidencia para comunicar el aporte real al desarrollo sostenible; al cuantificar impactos no financieros fortalece la <b>rendición de cuentas</b>, atrae inversiones responsables y promueve el compromiso con los ODS.</p>
  <p><b>Fórmula:</b> <code>SROI = beneficios sociales valuados / inversión</code>.</p>`,
  e: 'Programa de capacitación agrícola: inversión $1.000.000, beneficios $1.800.000 → SROI = 1,8 (cada peso invertido genera $1,8 de valor social).',
  k: ['SROI > 1 → genera más valor social del que cuesta.', 'Calculadora en Práctica.'],
  q: [['U5', 35, 'El Retorno Social de la Inversión (Social Return on Investment, SROI) traduce en términos monetarios los beneficios sociales o ambientales generados por una empresa.']],
  rel: ['control-estrategico', 'balance-social', 'rse', 'ods'] });

m.c({ id: 'control-digital', t: 'Tecnologías de control digital y dashboards',
  r: 'Herramientas digitales que gestionan información en tiempo real e integran KPI en tableros; mejoran precisión y rapidez y democratizan el acceso a los datos, incluso en pymes.',
  a: 'Robbins y Coulter (2022) · Chiavenato (2020) · Robbins y Judge (2019)',
  d: `<p>Al centralizar la información en dashboards se comparan resultados contra estándares y se detectan desvíos temprano; su éxito depende de elegir <b>indicadores relevantes</b>. Herramientas: Excel, Power BI, Google Data Studio. Fomentan decisiones basadas en evidencia.</p>
  <p><b>KPI con fórmulas</b> (ver concepto KPI): ausentismo %, productividad, ventas promedio.</p>`,
  e: 'E-commerce con ventas de 40, 55, 50, 70 y 60 → promedio 275 / 5 = 55 u/día, por debajo de la meta de 60 → reforzar campañas digitales.',
  k: ['Pregunta 10 del repaso de U5.', 'Ventajas: tiempo real, detección temprana, decisiones con evidencia, acceso democratizado.'],
  q: [['U5', 36, 'Al centralizar la información en tableros de control (dashboards), los directivos pueden comparar resultados contra estándares y detectar desvíos tempranamente.'], ['U5', 37, null], ['U5', 39, null]],
  rel: ['dashboards', 'kpi', 'business-intelligence', 'proceso-control'] });

m.c({ id: 'etica-control', t: 'Ética en el control: confianza y legitimidad',
  r: 'El control ético asegura resultados sin vulnerar la autonomía y dignidad de las personas; el control excesivo genera desconfianza, estrés y rotación. Un control legítimo se enfoca en objetivos y resultados, no en la esfera personal.',
  a: 'Robbins y Judge (2019) · Chiavenato (2020) · Robbins y Coulter (2022)',
  d: `<p>Las reglas deben ser <b>claras, proporcionales y compartidas</b> (Chiavenato). El desafío es el equilibrio entre <b>supervisión y respeto</b>. La legitimidad crece cuando el sistema se percibe justo y orientado al logro colectivo.</p>`,
  e: 'Call center que graba todas las llamadas sin avisar → dudas éticas y posibles conflictos legales. Alternativa ética: informar a los empleados y usar las grabaciones solo para capacitación y mejora del servicio.',
  k: ['Pregunta 15 del repaso de U5.', 'Riesgos del control excesivo: desconfianza, estrés, rotación.'],
  q: [['U5', 40, 'un control excesivo puede generar desconfianza (mistrust), estrés (stress) y rotación (turnover).'], ['U5', 41, 'El mayor desafío consiste en mantener un equilibrio (balance) entre supervisión y respeto.']],
  rel: ['etica-decisiones', 'principios-control', 'trabajo-remoto', 'clima'] });
})();
