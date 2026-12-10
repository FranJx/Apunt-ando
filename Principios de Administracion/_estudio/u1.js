/* UNIDAD 1 — Fundamentos de Administración (Parte 1) y La organización como sistema (Parte 2) */
(function () {
const m = MATERIA('payo');

m.unidad({
  id: 'u1', n: 1, t: 'Fundamentos de la Administración y la organización como sistema',
  sub: 'Qué es administrar, quién lo hace, de dónde viene la disciplina, sus grandes enfoques y cómo se entiende hoy a la organización: un sistema abierto en interacción con su entorno.',
  fuentes: ['U1A', 'U1B', 'TP1'],
  intro: '<p>La unidad tiene dos partes. La <b>Parte 1</b> define la administración, el proceso administrativo (planificar, organizar, dirigir, controlar) y el rol del administrador; recorre la historia desde Egipto hasta la Cuarta Revolución Industrial y presenta los enfoques (clásico, conductual, cuantitativo y contemporáneo). La <b>Parte 2</b> mira a la organización como <b>sistema abierto</b>: sus componentes, su entorno (PESTEL, stakeholders), los tipos de organizaciones y empresas, y la responsabilidad social.</p><p><b>Hilo conductor para el final:</b> cada enfoque histórico responde a un problema de su época (eficiencia en la fábrica → personas → decisiones cuantitativas → entorno cambiante). Si podés explicar ese hilo, podés relacionar casi cualquier pregunta de esta unidad.</p>',
  temas: [
    { t: 'La administración', items: ['admin-def', 'admin-naturaleza', 'admin-disciplina-proceso', 'admin-ciencia-arte', 'admin-relaciones', 'admin-caracteristicas'] },
    { t: 'El proceso administrativo', items: ['proceso-adm', 'fases-proceso'] },
    { t: 'Los administradores', items: ['administrador', 'eficacia-eficiencia', 'roles-gerenciales', 'habilidades-katz', 'competencias-adm'] },
    { t: 'Tecnologías disruptivas y el rol actual', items: ['transformacion-digital', 'tec-disruptivas', 'people-analytics', 'big-data', 'ciberseguridad', 'trabajo-remoto', 'vuca'] },
    { t: 'Antecedentes históricos', items: ['hist-antiguedad', 'hist-edad-media', 'filosofos', 'economistas', 'iglesia-militar', 'rev-ind-1', 'rev-ind-2', 'rev-ind-3', 'rev-ind-4'] },
    { t: 'Modelo clásico', items: ['modelo-clasico', 'taylor', 'gilbreth', 'gantt', 'fayol-tga', 'fayol-proceso', 'fayol-principios', 'weber'] },
    { t: 'Modelo conductual, Drucker y modelo cuantitativo', items: ['modelo-conductual', 'hawthorne', 'drucker', 'modelo-cuantitativo', 'tqm'] },
    { t: 'Modelos contemporáneos y nuevos paradigmas', items: ['contemporaneos', 'enfoque-sistemico', 'contingencias', 'management30', 'liderazgo-agil', 'design-thinking'] },
    { t: 'La organización como sistema (TGS)', items: ['tgs', 'sistema', 'elementos-sistema', 'clasif-sistemas', 'org-sistema-abierto', 'kast-rosenzweig'] },
    { t: 'El entorno organizacional', items: ['entorno', 'pestel', 'stakeholders', 'gobernanza'] },
    { t: 'Organizaciones y empresas', items: ['organizacion-def', 'org-caracteristicas', 'tipos-org', 'clasif-org', 'empresa', 'elementos-empresa', 'clasif-empresas', 'cultura-empresarial', 'imagen-corporativa'] },
    { t: 'Responsabilidad social y sostenibilidad', items: ['rse', 'rse-dimensiones', 'balance-social', 'ods'] }
  ]
});

/* ---------- La administración ---------- */
m.c({ id: 'admin-def', t: 'Definición de administración',
  r: 'Proceso de coordinar recursos y personas —mediante planificación, organización, dirección y control— para lograr objetivos de una organización.',
  a: 'Sverdlick · Buchele · Guzmán Valdivia · George R. Terry · Koontz y Weihrich',
  d: `<p>Según la RAE, <i>administrar</i> es gobernar, dirigir una institución, ordenar u organizar, ejercer un cargo o distribuir algo: todas situaciones que se dan dentro de una organización. Las definiciones académicas coinciden en tres ideas: <b>objetivos</b>, <b>trabajo a través de otros</b> y <b>uso de recursos</b>.</p>
  <table><tr><th>Autor</th><th>Idea central</th></tr>
  <tr><td>Sisky Mario Sverdlick</td><td>Coordinación de todos los recursos a través de planeación, dirección y control para lograr objetivos.</td></tr>
  <tr><td>Buchele</td><td>Trabajar con y a través de otras personas para lograr los objetivos de la organización formal.</td></tr>
  <tr><td>Guzmán Valdivia</td><td>Dirección eficaz de la colaboración de otras personas para obtener resultados.</td></tr>
  <tr><td>George R. Terry</td><td>Lograr un objetivo predeterminado mediante el esfuerzo ajeno.</td></tr>
  <tr><td>Koontz y Weihrich (1999)</td><td>Diseñar y mantener un entorno en el que, trabajando en grupos, los individuos cumplan eficientemente objetivos.</td></tr></table>`,
  k: ['Siempre hay <b>objetivos</b> predeterminados.', 'Se logra <b>a través de otras personas</b> (esfuerzo ajeno, colaboración).', 'Implica <b>coordinar recursos</b> con eficiencia.', 'La definición más citada en el final: <b>Koontz y Weihrich</b>.'],
  q: [['U1A', 4, 'La administración es el proceso de diseñar y mantener un entorno en el que, trabajando en grupos, los individuos cumplan eficientemente objetivos específicos'], ['U1A', 3, null]],
  rel: ['proceso-adm', 'admin-naturaleza', 'eficacia-eficiencia'] });

m.c({ id: 'admin-naturaleza', t: 'Naturaleza y propósito de la administración',
  r: 'Su naturaleza es la de un arte al que luego se sumaron conceptos científicos; su propósito es optimizar los recursos de la organización para alcanzar objetivos.',
  d: `<p><b>Naturaleza</b> = su esencia. La administración <b>nace como un arte</b> (intuición, experiencia) y después incorpora conceptos científicos que la convierten en <b>ciencia</b>.</p>
  <p><b>Propósito</b> = optimizar los recursos mediante su uso adecuado y técnicas que permitan alcanzar los objetivos. Se logra si se cumplen cuatro puntos:</p>
  <ol><li>Adecuado funcionamiento de todas las áreas.</li><li>Simplificación del trabajo (métodos y procedimientos).</li><li>Productividad y eficiencia por buena administración de recursos.</li><li>Contribuir al bienestar del entorno.</li></ol>`,
  k: ['Naturaleza: arte → ciencia.', 'Propósito: <b>optimización de recursos</b> para alcanzar objetivos.', 'Pregunta 1 de la guía: "¿Qué es la administración y cuál es su naturaleza y propósito?"'],
  q: [['U1A', 5, 'Es la optimización de los recursos con los que cuenta la organización, a través del uso adecuado de los mismos; utilizando una serie de técnicas que le permitan alcanzar los objetivos propuestos.']],
  rel: ['admin-def', 'admin-ciencia-arte', 'admin-disciplina-proceso'] });

m.c({ id: 'admin-disciplina-proceso', t: 'Administración como disciplina y como proceso · objeto y finalidad',
  r: 'Como disciplina es un cuerpo de conocimientos (principios, teorías); como proceso, las funciones que realizan los administradores. Su objeto es el organismo social y su finalidad, la eficiencia en el uso de recursos escasos.',
  d: `<ul><li><b>Como disciplina:</b> cuerpo acumulado de conocimientos: principios, conceptos, teorías.</li>
  <li><b>Como proceso:</b> funciones y actividades que los administradores realizan para lograr objetivos.</li></ul>
  <p><b>Objeto de estudio:</b> el grupo u organismo social, cualquiera sea, público o privado.</p>
  <p><b>Finalidad:</b> eficiencia en el uso y asignación de los recursos y maximización de ganancias, bajo la premisa de que <i>los recursos son escasos y las necesidades crecientes</i>.</p>`,
  k: ['Disciplina = conocimiento; proceso = acción.', 'Objeto: el organismo social (público o privado).', 'Premisa: recursos escasos, necesidades crecientes.'],
  e: 'En el TP1, Frutas del Sur aplica la administración como disciplina cuando usa conocimientos (normas ISO, programas de capacitación) y como proceso cuando planifica su expansión, organiza áreas, dirige y controla calidad.',
  q: [['U1A', 6, 'Su objeto está dado por el grupo social u organismo social, cualquiera que sea éste, ya sea que esté en el ámbito público o privado.']],
  rel: ['admin-def', 'proceso-adm'] });

m.c({ id: 'admin-ciencia-arte', t: 'La administración como ciencia, técnica y arte',
  r: 'Es ciencia (formula principios por observación sistemática), técnica (procedimientos y herramientas) y arte (creatividad, juicio y liderazgo).',
  d: `<table><tr><th>Perspectiva</th><th>Por qué</th></tr>
  <tr><td><b>Ciencia</b></td><td>Formula principios y leyes mediante observación y análisis sistemático; propone modelos aplicables (ej.: enfoques clásicos).</td></tr>
  <tr><td><b>Técnica</b></td><td>Implica procedimientos y herramientas; requiere habilidades operativas, planificación y ejecución.</td></tr>
  <tr><td><b>Arte</b></td><td>Exige creatividad, juicio y liderazgo: decidir, motivar y adaptarse con intuición y experiencia.</td></tr></table>`,
  k: ['Las tres perspectivas conviven; no se excluyen.', 'Se relaciona con la naturaleza: nace como arte y se vuelve ciencia.'],
  q: [['U1A', 8, 'es un arte, porque exige creatividad, juicio y liderazgo.']],
  rel: ['admin-naturaleza', 'taylor'] });

m.c({ id: 'admin-relaciones', t: 'Relación con otras disciplinas',
  r: 'La administración es interdisciplinaria: se apoya en sociología, derecho, contabilidad, economía, psicología, estadística, matemática, moral e ingeniería industrial.',
  d: `<ul><li><b>Sociología:</b> comportamiento del consumidor y necesidades sociales.</li><li><b>Derecho:</b> cumplir la legislación y resolver conflictos.</li>
  <li><b>Contabilidad:</b> análisis financiero y organización contable.</li><li><b>Economía:</b> intercambio, distribución y consumo (macro y micro).</li>
  <li><b>Psicología:</b> comprender y manejar al recurso humano.</li><li><b>Estadística:</b> recopilar y analizar datos para generar <i>insights</i>.</li>
  <li><b>Matemática:</b> análisis de procedimientos.</li><li><b>Moral:</b> compromiso con la sociedad → Responsabilidad Social.</li>
  <li><b>Ingeniería industrial:</b> técnicas para procedimientos eficaces y eficientes.</li></ul>`,
  k: ['Nueve disciplinas: tip mnemotécnico "SoDeCoEco-PsiEsMa-MoIn".', 'La relación con la Moral se conecta con la RSE.'],
  q: [['U1A', 9, 'La administración, al ser interdisciplinaria, se fundamenta y relaciona con diversas ciencias y disciplinas']],
  rel: ['admin-caracteristicas', 'rse', 'co-disciplinas'] });

m.c({ id: 'admin-caracteristicas', t: 'Características de la administración',
  r: 'Universalidad, especificidad, unidad temporal, unidad jerárquica, flexibilidad, interdisciplinariedad y valor instrumental.',
  d: `<ul><li><b>Universalidad:</b> aplicable a cualquier organización, sea cual sea su naturaleza.</li>
  <li><b>Especificidad:</b> es una ciencia social con herramientas propias.</li>
  <li><b>Unidad temporal:</b> las fases se ejecutan de forma simultánea y dinámica.</li>
  <li><b>Unidad jerárquica:</b> requiere una jerarquía o estructura que establezca obligaciones y procesos.</li>
  <li><b>Flexibilidad:</b> se adapta a los pormenores de cada organización.</li>
  <li><b>Interdisciplinariedad:</b> se interrelaciona con otras disciplinas.</li>
  <li><b>Valor instrumental:</b> sus conocimientos son fácilmente aplicables a proyectos y organizaciones.</li></ul>`,
  k: ['Son 7: Universalidad, Especificidad, Unidad temporal, Unidad jerárquica, Flexibilidad, Interdisciplinariedad, Valor instrumental.', 'Unidad temporal ≠ secuencia: en la realidad las fases ocurren a la vez.'],
  q: [['U1A', 11, 'Universalidad: El conocimiento administrativo es extendible o aplicable a cualquier campo o sector.']],
  rel: ['admin-relaciones', 'fases-proceso'] });

/* ---------- Proceso administrativo ---------- */
m.c({ id: 'proceso-adm', t: 'Proceso administrativo',
  r: 'Conjunto de fases o funciones interrelacionadas (planificación, organización, dirección y control) que el administrador realiza para lograr objetivos de forma ordenada y eficiente.',
  a: 'Harold Koontz · George R. Terry · Stephen P. Robbins · (origen: Henri Fayol)',
  d: `<p>Es un conjunto de fases que permiten al administrador ordenar sus tareas; su finalidad es lograr resultados mediante acciones sistemáticas y racionales y hacer un mejor uso de los recursos.</p>
  <table><tr><th>Autor</th><th>Fases</th><th>Matiz</th></tr>
  <tr><td><b>Fayol</b> (origen)</td><td>Prever, organizar, dirigir, coordinar, controlar</td><td>Primer autor del proceso (POCCC)</td></tr>
  <tr><td><b>Koontz</b></td><td>Planeación, organización, <b>integración del personal</b>, dirección, control</td><td>Enfoque operacional (visión clásica), 5 elementos</td></tr>
  <tr><td><b>Terry</b></td><td>Planeación, organización, <b>ejecución</b>, control</td><td>"Núcleo esencial de la administración"</td></tr>
  <tr><td><b>Robbins</b></td><td>Planeación, organización, dirección, control</td><td>Método sistemático de actividades interrelacionadas (visión contemporánea)</td></tr></table>`,
  k: ['Versión estándar de la materia: <b>P-O-D-C</b> (planificar, organizar, dirigir, controlar).', 'Koontz agrega <b>integración de personal</b>; Terry habla de <b>ejecución</b>.', 'Su autor original es <b>Fayol</b> (prever, organizar, dirigir, coordinar, controlar).', 'TP1 pide comparar Koontz (clásico) con Robbins (contemporáneo).'],
  q: [['U1A', 13, 'Es un conjunto de fases o etapas que permiten al administrador organizar sus tareas de forma ordenada.'], ['U1A', 14, null]],
  rel: ['fases-proceso', 'fayol-proceso', 'planeamiento-def', 'estructura-org', 'liderazgo-def', 'control-def'] });

m.c({ id: 'fases-proceso', t: 'Fases y etapas del proceso administrativo',
  r: 'Etapa mecánica o estructural (planificación y organización) y etapa dinámica u operativa (dirección y control).',
  d: `<table><tr><th>Etapa</th><th>Fase</th><th>Actividades típicas</th></tr>
  <tr><td rowspan="2"><b>Mecánica / estructural</b><br><small>(cómo debería funcionar)</small></td><td>Planificación</td><td>Definir objetivos; determinar la situación actual; identificar eventos futuros; elegir cómo resolver problemas; implementar y evaluar.</td></tr>
  <tr><td>Organización</td><td>Dividir el trabajo en tareas; subdividir en unidades operativas; asignar autoridad por sector; proveer recursos; definir quién depende de quién; integrar actividades.</td></tr>
  <tr><td rowspan="2"><b>Dinámica / operativa</b><br><small>(cómo funciona en la práctica)</small></td><td>Dirección</td><td>Motivar; recompensar (salario); atender necesidades de colaboradores; comunicación eficiente entre sectores.</td></tr>
  <tr><td>Control</td><td>Evaluar resultados; contrastar con lo planeado; identificar problemas y aplicar medidas correctivas.</td></tr></table>`,
  k: ['Mecánica = <b>planificación + organización</b>.', 'Dinámica = <b>dirección + control</b>.', 'Cada fase es una unidad de la materia: U2 planificación, U3 organización, U4 dirección, U5 control.'],
  q: [['U1A', 15, 'las cuatro fases antes mencionadas se dividen en dos grupos de acuerdo a su etapa de ejecución: mecánicas (planificación y organización) y dinámicas (dirección y control).']],
  rel: ['proceso-adm', 'proceso-planeamiento', 'diseno-org', 'motivacion', 'proceso-control'] });

/* ---------- Administradores ---------- */
m.c({ id: 'administrador', t: 'Administradores: quiénes son, por qué importan y niveles',
  r: 'Un administrador coordina y supervisa el trabajo de otras personas para lograr los objetivos organizacionales; hay de alto nivel, de nivel medio y de supervisión (primera línea).',
  d: `<p><b>¿Por qué son importantes?</b> Dan dirección a la organización, crean y coordinan el entorno laboral para que otros puedan trabajar y contribuyen a la productividad y lealtad de la fuerza laboral.</p>
  <p><b>Niveles (pirámide):</b></p><ul>
  <li><b>Alto nivel:</b> toman decisiones que impactan en toda la organización; formulan políticas generales.</li>
  <li><b>Nivel medio:</b> administran el trabajo de los supervisores; responsables de una unidad.</li>
  <li><b>Supervisión (primera línea):</b> administran el trabajo de la base de la pirámide.</li>
  <li><b>Empleados no administradores:</b> trabajan en la organización sin supervisar a otros.</li></ul>
  <p><b>¿Qué hacen?</b> Se esfuerzan por aprovechar los recursos (eficiencia) y lograr los objetivos (eficacia).</p>`,
  k: ['Definición: "coordina y supervisa el trabajo de otras personas".', 'Tres niveles: alto, medio, supervisión.', 'Se vincula con habilidades de Katz (cada nivel requiere una mezcla distinta).'],
  q: [['U1A', 18, 'Un administrador es quien coordina y supervisa el trabajo de otras personas para lograr los objetivos organizacionales.'], ['U1A', 20, null]],
  rel: ['habilidades-katz', 'eficacia-eficiencia', 'roles-gerenciales', 'niveles-planes'] });

m.c({ id: 'eficacia-eficiencia', t: 'Eficacia, eficiencia y efectividad',
  r: 'Eficacia es hacer las cosas correctas (lograr objetivos); eficiencia es hacer bien las cosas (mejor relación recursos-resultados); efectividad es hacer bien las cosas correctas (ambas a la vez).',
  d: `<table><tr><th></th><th>Eficiencia</th><th>Eficacia</th></tr>
  <tr><td>Definición</td><td>Hacer <b>bien</b> las cosas: mejor relación entre recursos empleados y resultados</td><td>Hacer las cosas <b>correctas</b>: lograr los objetivos</td></tr>
  <tr><td>Énfasis</td><td>En los <b>medios</b> («cómo»)</td><td>En los <b>resultados</b> («qué»)</td></tr>
  <tr><td>Acciones</td><td>Resolver problemas, ahorrar gastos, cumplir tareas, capacitar</td><td>Lograr objetivos, crear valor, obtener resultados</td></tr>
  <tr><td>Enfoque</td><td>Reactivo (del pasado al presente)</td><td>Proactivo (del futuro al presente)</td></tr>
  <tr><td>Pregunta</td><td>¿Cómo hacer mejor lo que hacemos?</td><td>¿Qué deberíamos estar haciendo?</td></tr></table>
  <p><b>Efectividad = Eficacia + Eficiencia:</b> tareas realizadas de manera eficiente y eficaz («qué» y «cómo»). El modelo de mejora de la eficiencia se apoya en tres pilares: personas, procesos y clientes.</p>`,
  k: ['Eficacia → <b>QUÉ</b> (resultados). Eficiencia → <b>CÓMO</b> (recursos).', '<b>Efectividad = eficacia + eficiencia</b>.', 'Se puede ser eficaz sin ser eficiente (lograr la meta gastando de más).'],
  e: 'TP1 · Dos fábricas de mermelada envasan 10.000 tarros/día con igual calidad pero distinto costo: <b>ambas son eficaces</b> y <b>una es más eficiente que la otra</b> (la de menor costo). Respuesta correcta: b.',
  q: [['U1A', 22, 'Eficacia: hacer las cosas correctas.'], ['U1A', 22, 'Efectividad: hacer bien las cosas correctas.']],
  rel: ['administrador', 'objetivos', 'control-def'] });

m.c({ id: 'roles-gerenciales', t: 'Roles del administrador',
  r: 'Interpersonales (representante, enlace, líder), informativos (monitor, portavoz, difusor) y de decisión (emprendedor, solucionador de conflictos, asignador de recursos).',
  a: 'Henry Mintzberg (clasificación de roles gerenciales)',
  d: `<table><tr><th>Grupo</th><th>Qué involucra</th><th>Roles</th></tr>
  <tr><td><b>Interpersonales</b></td><td>Personas y deberes ceremoniales y simbólicos</td><td>Representante, enlace, líder</td></tr>
  <tr><td><b>Informativos</b></td><td>Recopilar, recibir y transmitir información</td><td>Monitor, portavoz, difusor</td></tr>
  <tr><td><b>De decisión</b></td><td>Tomar decisiones, elegir alternativas</td><td>Emprendedor, solucionador de conflictos, asignador de recursos</td></tr></table>`,
  k: ['3 grupos × 3 roles = 9 roles (el material lista 9).', 'No confundir roles (qué papel cumple) con habilidades (qué capacidad necesita).'],
  q: [['U1A', 24, 'Roles de decisión: Giran en torno de la toma de decisiones o a la elección de alternativas']],
  rel: ['habilidades-katz', 'administrador', 'decision-def'] });

m.c({ id: 'habilidades-katz', t: 'Habilidades del administrador (conceptuales, humanas, técnicas)',
  r: 'Conceptuales (pensar situaciones abstractas y complejas), humanas (trabajar con otros) y técnicas (conocimiento específico del trabajo); su peso cambia según el nivel jerárquico.',
  a: 'Robert Katz (modelo de las tres habilidades)',
  d: `<ul><li><b>Conceptuales:</b> conceptualizar situaciones abstractas y complejas (ideas y conceptos). Predominan en el <b>nivel institucional / alta dirección</b>.</li>
  <li><b>Humanas:</b> capacidad para trabajar con otras personas (relación interpersonal). Importantes en <b>todos</b> los niveles, especialmente en la gerencia media.</li>
  <li><b>Técnicas:</b> conocimiento específico del trabajo (manejo de objetos físicos, hacer y ejecutar). Predominan en el <b>nivel operacional / supervisión</b>.</li></ul>
  <p>A medida que se sube en la pirámide, crecen las conceptuales y bajan las técnicas; las humanas se mantienen.</p>`,
  k: ['Alta dirección → conceptuales. Supervisión → técnicas. Humanas → en todos.', 'TP1 pide graficar la pirámide con las habilidades de cada nivel.'],
  q: [['U1A', 25, null], ['U1A', 24, 'Conocimiento específico del trabajo']],
  rel: ['administrador', 'competencias-adm', 'roles-gerenciales'] });

m.c({ id: 'competencias-adm', t: 'Competencias del administrador',
  r: 'Conocimiento (saber), perspectiva (saber hacer) y actitud (lograr que las cosas sucedan); sumadas a las habilidades conducen al éxito profesional.',
  d: `<ul><li><b>Conocimiento (saber):</b> know how, información, actualización profesional, superación constante.</li>
  <li><b>Perspectiva (saber hacer):</b> visión personal; manera práctica de aplicar el conocimiento a problemas.</li>
  <li><b>Actitud (lograr que las cosas sucedan):</b> comportamiento activo y proactivo, espíritu emprendedor y de equipo, liderazgo y comunicación.</li></ul>
  <p>Fórmula del material: <b>Habilidades (conceptuales, humanas, técnicas) + Conocimiento + Perspectiva + Actitud = Éxito profesional</b>.</p>`,
  k: ['Saber · Saber hacer · Hacer que suceda.', 'El administrador del siglo XXI: analítico, innovador, empático y tecnológicamente competente.'],
  q: [['U1A', 26, null], ['U1A', 36, 'El administrador del siglo XXI debe ser analítico, innovador, empático y tecnológicamente competente. Ya no basta con saber dirigir: debe saber transformar.']],
  rel: ['habilidades-katz', 'soft-skills'] });

/* ---------- Tecnologías disruptivas ---------- */
m.c({ id: 'transformacion-digital', t: 'Transformación digital',
  r: 'Integrar tecnologías en todos los procesos organizacionales, generando nuevas formas de trabajo y modelos de negocio; el administrador lidera ese cambio.',
  d: `<p>Ya no alcanza con dirigir tareas: el administrador debe <b>liderar procesos de cambio profundo</b> y acompañar a las personas en la adopción de nuevas herramientas. La transformación digital asegura competitividad en un entorno global y dinámico.</p>`,
  e: 'Una cooperativa misionera incorpora ventas en línea y análisis en tiempo real: amplía su alcance y decide con datos.',
  k: ['No es solo comprar tecnología: cambia procesos, trabajo y modelo de negocio.', 'Rol del administrador: líder del cambio.'],
  q: [['U1A', 29, 'La transformación digital implica integrar tecnologías en todos los procesos organizacionales, generando nuevas formas de trabajo y modelos de negocio.']],
  rel: ['tec-disruptivas', 'cultura-actual', 'erp'] });

m.c({ id: 'tec-disruptivas', t: 'Tecnologías disruptivas',
  r: 'Innovaciones que cambian radicalmente las reglas del mercado (IA, big data, blockchain, impresión 3D); adoptarlas es condición de supervivencia.',
  d: `<p>El administrador debe <b>anticipar</b> cambios tecnológicos, comprender sus efectos y generar estrategias de adaptación rápida. Ejemplo: la automatización contable reduce tareas rutinarias y libera tiempo para la estrategia.</p>
  <p>Se vinculan con People Analytics, Big Data, ciberseguridad, trabajo remoto y el entorno VUCA.</p>`,
  k: ['Ejemplos: inteligencia artificial, big data, blockchain, impresión 3D.', '"No es opcional, sino una condición de supervivencia."'],
  q: [['U1A', 30, 'Reconocer y aplicar tecnologías disruptivas no es opcional, sino una condición de supervivencia en el escenario competitivo actual.']],
  rel: ['transformacion-digital', 'ia-gestion', 'big-data', 'rev-ind-4'] });

m.c({ id: 'people-analytics', t: 'People Analytics',
  r: 'Uso de datos para comprender a los equipos, identificar patrones y anticipar problemas en la gestión de personas.',
  d: `<p>Complementa la intuición con análisis predictivo y convierte a RRHH en una función <b>predictiva y estratégica</b>.</p>`,
  e: 'Una pyme analiza tasas de ausentismo, detecta conflictos internos y responde con capacitaciones y programas de motivación.',
  k: ['Datos aplicados a personas (RRHH).', 'Ejemplo típico: ausentismo → KPI.'],
  q: [['U1A', 31, 'People Analytics convierte a RRHH en una función predictiva y estratégica']],
  rel: ['kpi', 'big-data', 'co-objetivos'] });

m.c({ id: 'ciberseguridad', t: 'Ciberseguridad',
  r: 'Protección de la información sensible frente a hackeos, fraudes o robos de identidad; hoy es un pilar ético y legal de la administración.',
  d: `<p>Responsabilidad del administrador: garantizar protocolos de seguridad, capacitar al personal y cumplir normativas. Un correo mal enviado o una contraseña débil puede afectar reputación y finanzas.</p>`,
  k: ['No es solo técnica: es ética y legal.', 'Se relaciona con la característica de información "segura".'],
  q: [['U1A', 33, 'la seguridad informática no es solo técnica: se ha convertido en un pilar ético y legal de la administración moderna.']],
  rel: ['informacion', 'tec-disruptivas'] });

m.c({ id: 'vuca', t: 'Entorno VUCA',
  r: 'Contexto Volátil, Incierto, Complejo y Ambiguo, donde lo rígido pierde eficacia y se requiere flexibilidad, resiliencia y aprendizaje continuo.',
  d: `<p>V = volátil, U = incierto (<i>uncertain</i>), C = complejo, A = ambiguo. Administrar en VUCA exige visión adaptativa y de largo plazo.</p>`,
  e: 'Empresas logísticas que modifican sus rutas de distribución en días ante nuevas regulaciones.',
  k: ['Volátil · Incierto · Complejo · Ambiguo.', 'Conecta con el enfoque de contingencias y con estructuras orgánicas/ágiles.'],
  q: [['U1A', 35, 'Vivimos en un contexto volátil, incierto, complejo y ambiguo (VUCA), donde lo rígido pierde eficacia.']],
  rel: ['contingencias', 'mecanicista-organica', 'liderazgo-agil', 'escenarios'] });

/* ---------- Historia ---------- */
m.c({ id: 'hist-antiguedad', t: 'Antecedentes: Egipto y China',
  r: 'La administración aparece cuando las sociedades necesitan coordinar grandes grupos para objetivos complejos: las pirámides de Egipto y la Constitución de Chow en China.',
  d: `<p><b>Egipto (2635 a.C.):</b> dirigentes capaces de planear, organizar y controlar a miles de trabajadores. Una pirámide empleó 100.000 personas durante 20 años. Planificación de actividades industriales y navegación (comercio exterior), registro de tierras (antecedente del catastro), visires que elaboraban balances de ingresos y gastos. El libro de <b>Ptha-hotep</b> destaca escuchar y hacer justicia; el <b>Aboyet</b>, la planificación y las juntas de consejo.</p>
  <p><b>China (≈1100 a.C.):</b> la <b>Constitución de Chow</b> describe las funciones de todos los servidores del emperador → antecedente de la <b>definición de funciones</b> (descripción de puestos).</p>`,
  k: ['La administración NO nace con las empresas modernas.', 'Egipto → planificación, organización y control de grandes obras.', 'China → definición de funciones.'],
  q: [['U1A', 39, 'La administración no nace con las empresas modernas. Aparece cuando las sociedades humanas necesitan coordinar grandes grupos de personas para lograr objetivos complejos.'], ['U1A', 40, null]],
  rel: ['hist-edad-media', 'filosofos'] });

m.c({ id: 'hist-edad-media', t: 'Antecedentes: Edad Media y feudalismo',
  r: 'Con el feudalismo (476–1492) surge la administración descentralizada; la estructura militar aporta dirección, liderazgo y disciplina.',
  d: `<p>En los feudos cada señor administraba con jurisdicción propia, aunque con obligaciones hacia el rey → <b>administración descentralizada</b>. El vasallaje era un contrato bilateral de fidelidad y servicio.</p>`,
  k: ['Feudalismo → descentralización.', 'Aporte militar: dirección, liderazgo, disciplina.'],
  q: [['U1A', 41, 'Con el feudalismo se origina la administración descentralizada']],
  rel: ['hist-antiguedad', 'iglesia-militar', 'centralizacion'] });

m.c({ id: 'filosofos', t: 'Influencia de los filósofos',
  r: 'Sócrates (administración como habilidad personal), Aristóteles (monarquía, aristocracia, democracia) y Descartes (método cartesiano: duda, análisis, síntesis, enumeración).',
  a: 'Sócrates · Aristóteles · René Descartes',
  d: `<ul><li><b>Sócrates:</b> la administración es una habilidad personal separada del conocimiento técnico y de la experiencia.</li>
  <li><b>Aristóteles:</b> tres formas de administración pública: monarquía (uno), aristocracia (élite), democracia (pueblo).</li>
  <li><b>Descartes — método cartesiano:</b><ol><li><b>Duda sistemática / evidencia:</b> aceptar solo lo evidentemente cierto.</li><li><b>Análisis / descomposición:</b> dividir cada problema en partes.</li><li><b>Síntesis / composición:</b> ir de lo más fácil a lo más difícil.</li><li><b>Enumeración / verificación:</b> revisar para no omitir nada.</li></ol></li></ul>
  <p>El método cartesiano influyó en la administración científica (descomponer tareas). La TGS de Bertalanffy luego lo cuestiona.</p>`,
  k: ['Descartes: 4 principios — duda, análisis, síntesis, enumeración.', 'Conexión: Taylor descompone el trabajo como Descartes descompone problemas.'],
  q: [['U1A', 43, 'PRINCIPIO DEL ANÁLISIS O DE DESCOMPOSICIÓN: dividir y descomponer cada dificultad o problema en tantas partes como sea posible']],
  rel: ['tgs', 'taylor'] });

m.c({ id: 'economistas', t: 'Influencia de los economistas: Adam Smith y Karl Marx',
  r: 'Smith (liberalismo, libre competencia, división del trabajo y especialización) y Marx (capitalismo como etapa transitoria; el socialismo y el sindicalismo obligan a perfeccionar los factores de producción).',
  a: 'Adam Smith (1723–1790) · Karl Marx (1818–1883)',
  d: `<p><b>Adam Smith</b>, fundador de la economía clásica: la vida económica debe separarse del Estado; libre competencia; los mercados asignan recursos eficientemente; el Gobierno interviene solo cuando no hay mercado o deja de funcionar. Aportes clave: <b>principio de especialización</b> y <b>de división del trabajo</b>.</p>
  <p><b>Karl Marx</b> (con Engels): socialismo científico, materialismo histórico; el capitalismo es un modo de producción transitorio con crisis cíclicas. El socialismo y el sindicalismo obligaron al capitalismo a perfeccionar los factores de producción.</p>`,
  k: ['Smith → <b>división del trabajo y especialización</b> (base de la estructura organizacional).', 'Marx → presión social que obliga a mejorar las condiciones de producción.'],
  q: [['U1A', 44, 'Principio de la especialización. - Principio de la división del trabajo.'], ['U1A', 45, null]],
  rel: ['especializacion', 'rev-ind-1'] });

m.c({ id: 'iglesia-militar', t: 'Influencia de la Iglesia Católica y de la organización militar',
  r: 'La Iglesia aporta la estructura jerárquica con objetivos y doctrina; lo militar aporta organización lineal, unidad de mando, escala jerárquica y principio de dirección.',
  d: `<p><b>Iglesia Católica (s. II):</b> estructura jerárquica con objetivos y doctrinas; gestión del diezmo.</p>
  <p><b>Organización militar:</b></p><ul><li><b>Organización lineal</b> (origen en ejércitos antiguos y medievales).</li><li><b>Unidad de mando:</b> cada subordinado tiene un solo superior.</li><li><b>Escala jerárquica:</b> grados de autoridad y responsabilidad; necesidad de delegar.</li><li><b>Principio de dirección:</b> todo soldado debe saber qué se espera de él.</li></ul>`,
  k: ['Unidad de mando y escala jerárquica vienen del ejército.', 'La estructura lineal tiene origen militar.'],
  q: [['U1A', 46, 'PRINCIPIO DE LA UNIDAD DE MANDO: cada subordinado sólo puede tener un superior.']],
  rel: ['cadena-mando', 'estructura-lineal', 'fayol-principios'] });

m.c({ id: 'rev-ind-1', t: 'Primera Revolución Industrial (≈1760–1840)',
  r: 'Revolución del carbón y del hierro en Gran Bretaña: mecanización, máquina de vapor, sistema fabril basado en la división del trabajo y aceleración de transportes; nacen los primeros gerentes profesionales.',
  d: `<p><b>Fases:</b></p><ol><li><b>Mecanización</b> de industria y agricultura (máquina de hilar, telar mecánico): sustituyen la fuerza muscular.</li><li><b>Fuerza motriz:</b> máquina de vapor; los talleres se convierten en <b>fábricas</b>.</li><li><b>Sistema fabril:</b> el artesano es reemplazado por el <b>operario no calificado</b>; división del trabajo, tareas repetitivas; proletariado con jornadas de 12–13 h; migración y urbanización.</li><li><b>Transportes y comunicaciones:</b> ferrocarril, telégrafo, teléfono.</li></ol>
  <p>Gran Bretaña se industrializa primero por mano de obra, mercado interno amplio, hierro y carbón, y mentalidad liberal. <b>Consecuencias:</b> navegación a vapor, ferrocarril (1830 Liverpool–Manchester), integración vertical, emporios que ya no podían dirigir grupos familiares → <b>aparecen los primeros gerentes profesionales</b>.</p>`,
  k: ['Nuevo problema administrativo: <b>organizar a miles de trabajadores</b> en fábricas.', 'Consecuencia clave para la materia: surgen gerentes profesionales.'],
  q: [['U1A', 48, 'CARACTERÍSTICAS: revolución del carbón y del hierro.'], ['U1A', 54, 'Aparecen los primeros gerentes profesionales y organizadores.']],
  rel: ['economistas', 'rev-ind-2', 'modelo-clasico'] });

m.c({ id: 'rev-ind-2', t: 'Segunda Revolución Industrial (1879–1914)',
  r: 'Revolución del acero y la electricidad: triunfo de la gran industria, petróleo y electricidad, máquinas automáticas, ciencia aplicada, sociedades anónimas y bancos; EE.UU. y Alemania se industrializan.',
  d: `<ol><li>Acero en lugar de hierro.</li><li>Electricidad y petróleo en lugar del vapor.</li><li>Máquinas automáticas y especialización del trabajador.</li><li>Dominio de la industria por la ciencia.</li><li>Transformación de transportes y comunicaciones.</li><li>Nuevas formas de organización capitalista.</li><li>Expansión de la industrialización hasta Oriente.</li></ol>
  <p><b>Consecuencias:</b> el textil pierde liderazgo frente a siderurgia, electricidad y química; Gran Bretaña pierde supremacía; el negocio familiar no alcanza → <b>sociedades anónimas</b> y bancos clave; crecimiento demográfico, urbanización, sindicatos. A fines del XIX aparecen <b>nuevos sistemas de trabajo para mejorar la productividad</b> (antesala de Taylor).</p>`,
  k: ['Acero + electricidad + petróleo.', 'Nacen las sociedades anónimas.', 'Contexto que da origen a la administración científica.'],
  q: [['U1A', 57, '¿Qué harán los empresarios? Crear sociedades anónimas'], ['U1A', 58, 'A fines del XIX se ponen en marcha nuevos sistemas de trabajo, para mejorar la productividad de las empresas']],
  rel: ['rev-ind-1', 'rev-ind-3', 'taylor'] });

m.c({ id: 'rev-ind-3', t: 'Tercera Revolución Industrial',
  r: 'La "Sociedad de la Información" (mediados del s. XX): convergencia de comunicaciones y energía; internet, computadoras, telefonía móvil, renovables. Concepto de Jeremy Rifkin.',
  d: `<p>Liderada por EE.UU., la UE y Japón. También llamada Revolución Científica y Tecnológica; planteada por <b>Jeremy Rifkin</b> y avalada por el Parlamento Europeo (2006). <b>5 pilares:</b> energías renovables; edificios como microcentrales; hidrógeno y almacenamiento; redes inteligentes (smart grids); vehículos eléctricos.</p>
  <p><b>Innovaciones:</b> internet, ordenadores, telefonía móvil, comunicaciones inalámbricas, hardware, software, nanotecnología, renovables.</p>`,
  k: ['"Sociedad de la información".', 'Autor: Jeremy Rifkin.'],
  q: [['U1A', 61, 'La Tercera Revolución Industrial, también conocida como la “Sociedad de la Información”, surgió a mediados del siglo XX']],
  rel: ['rev-ind-2', 'rev-ind-4'] });

m.c({ id: 'rev-ind-4', t: 'Cuarta Revolución Industrial (Industria 4.0)',
  r: 'Concepto de Klaus Schwab (2016): fusión de tecnologías físicas, digitales y biológicas; fábricas inteligentes, IA, nanotecnología, computación cuántica.',
  d: `<p>Se marca su inicio hacia 2014 con fábricas inteligentes y gestión online de la producción. Lo distintivo no son solo los sistemas conectados, sino la <b>fusión e interacción de dominios físicos, digitales y biológicos</b> (de la secuenciación genética a la computación cuántica).</p>
  <p>Pregunta del material: si cada revolución cambió la forma de producir, ¿qué cambia hoy en la administración? → la tecnología, la forma de decidir (datos), el rol del administrador y la velocidad de los mercados.</p>`,
  k: ['Klaus Schwab, Foro Económico Mundial (2016).', 'Fusión físico–digital–biológico.'],
  q: [['U1A', 64, 'Es la fusión de estas tecnologías y su interacción a través de los dominios físicos, digitales y biológicos lo que hace que la Cuarta Revolución Industrial sea diferente a las anteriores.']],
  rel: ['rev-ind-3', 'tec-disruptivas', 'transformacion-digital'] });

/* ---------- Modelo clásico ---------- */
m.c({ id: 'modelo-clasico', t: 'Modelo clásico (1911–1947)',
  r: 'Primer gran enfoque: énfasis en la racionalidad para que organizaciones y trabajadores sean lo más eficientes posible. Incluye la administración científica (Taylor), la teoría general de la administración (Fayol) y la burocracia (Weber).',
  d: `<p>Los <b>principales enfoques de la administración</b> son: <b>clásico</b>, <b>conductual</b>, <b>cuantitativo</b> y <b>contemporáneo</b> (sistémico y de contingencias).</p>
  <table><tr><th>Corriente clásica</th><th>Foco</th><th>Autor</th></tr>
  <tr><td>Administración científica</td><td>La tarea del operario: "la mejor forma" de hacer el trabajo</td><td>Taylor, Gilbreth, Gantt</td></tr>
  <tr><td>Teoría general de la administración</td><td>La organización como un todo y lo que hace el administrador</td><td>Fayol</td></tr>
  <tr><td>Teoría de la burocracia</td><td>Organización racional basada en reglas e impersonalidad</td><td>Weber</td></tr></table>`,
  k: ['Pregunta 4 de la guía: los 4 enfoques principales.', 'Clásico = racionalidad y eficiencia.', 'Taylor mira "de abajo hacia arriba" (la tarea); Fayol "de arriba hacia abajo" (la estructura).'],
  q: [['U1A', 69, 'Énfasis en la racionalidad como el hacer que las organizaciones y los trabajadores fuesen lo más eficientes posibles.'], ['U1A', 68, null]],
  rel: ['taylor', 'fayol-tga', 'weber', 'modelo-conductual', 'modelo-cuantitativo', 'contemporaneos'] });

m.c({ id: 'taylor', t: 'Frederick W. Taylor y la administración científica',
  r: 'Padre de la administración científica (Principios de la administración científica, 1911): uso del método científico para definir "la mejor forma" de hacer un trabajo.',
  a: 'Frederick Winslow Taylor',
  d: `<p>La administración científica usa métodos científicos para definir "la mejor forma" (<i>the one best way</i>) de realizar un trabajo. Tres ejes:</p>
  <ol><li>Asignar el trabajo a la <b>persona correcta</b> con las herramientas y el equipo adecuados.</li><li>Tener un <b>método estandarizado</b> para realizar el trabajo.</li><li>Dar un <b>incentivo económico</b> al trabajador.</li></ol>
  <p>Supervisión <b>funcional</b>: varios capataces especializados sobre el mismo operario (cada uno en su tema). Esto es la base de la estructura funcional.</p>
  <p><b>Hoy:</b> se sigue usando en el estudio de tiempos y movimientos, la selección del personal mejor calificado y los incentivos por producción; la robótica adaptativa aumenta la eficiencia.</p>`,
  k: ['Obra: <i>Principios de la administración científica</i> (1911).', 'Persona correcta + método estándar + incentivo económico.', 'Supervisión funcional (Taylor) vs. unidad de mando (Fayol) — se pregunta en TP1.', 'Representantes: Taylor, los Gilbreth, Gantt.'],
  e: 'TP1 (Design Iluminación): el ingeniero asesor en métodos y tiempos, el capataz técnico cada 8 operarios y el premio a la productividad son aportes de la administración científica.',
  q: [['U1A', 69, 'El uso de métodos científicos para definir “la mejor forma” de realizar un trabajo'], ['U1A', 74, null]],
  rel: ['gilbreth', 'gantt', 'fayol-tga', 'estructura-funcional', 'especializacion'] });

m.c({ id: 'gilbreth', t: 'Frank y Lillian Gilbreth',
  r: 'Estudiaron el trabajo para eliminar movimientos manuales y corporales ineficientes; inventaron el microcronómetro.',
  a: 'Frank y Lillian Gilbreth',
  d: `<ul><li>Eliminar movimientos inútiles.</li><li>Diseño y uso de herramientas y equipos adecuados.</li><li><b>Microcronómetro:</b> registraba cada movimiento y el tiempo invertido, para identificar los inútiles.</li></ul>`,
  k: ['Estudio de <b>movimientos</b> (Taylor: tiempos; Gilbreth: movimientos).'],
  q: [['U1A', 71, 'Inventaron el MICROCRONÓMETRO → grababa los movimientos de un trabajador y la cantidad de tiempo invertido en cada movimiento.']],
  rel: ['taylor', 'gantt'] });

m.c({ id: 'gantt', t: 'Henry L. Gantt y el diagrama de Gantt',
  r: 'Seguidor de Taylor que buscó mayor cooperación de los trabajadores; creó la gráfica de barras horizontales para planear y controlar actividades y sentó bases del CPM y PERT.',
  a: 'Henry Lawrence Gantt (1861–1919)',
  d: `<p>Desarrolló incentivos pero se enfocó en un ambiente de cooperación; abandonó las tasas diferenciales de Taylor por motivar poco. Su gran aporte: la <b>gráfica de Gantt</b> (barras horizontales en una línea de tiempo) para planificar y controlar actividades. Bases de la <b>ruta crítica (CPM)</b> y de <b>PERT</b>.</p>
  <p>En la U5 reaparece como <b>instrumento de control</b>: determinar tareas, ordenarlas (cronológicas o simultáneas) y trazarlas en el tiempo.</p>`,
  k: ['Gantt sirve para planear Y controlar.', 'Antecedente de CPM y PERT.'],
  q: [['U1A', 72, 'Su aportación más relevante fue el diseño de técnicas gráficas (de gran uso en la planeación), barras horizontales que muestran la planeación y control de una serie de actividades.'], ['U5', 20, null]],
  rel: ['taylor', 'instrumentos-control'] });

m.c({ id: 'fayol-tga', t: 'Henri Fayol y la Teoría General de la Administración',
  r: 'Padre de la administración moderna (Administración Industrial y General, 1916); primero en definir las áreas funcionales: técnica, comercial, financiera, seguridad, contable y administrativa.',
  a: 'Henri Fayol',
  d: `<p><b>Áreas (funciones) de la empresa según Fayol:</b></p><ol>
  <li><b>Técnicas:</b> transformación y producción de bienes y servicios.</li>
  <li><b>Comerciales:</b> compra, venta y permuta.</li>
  <li><b>Financieras:</b> captación y buen uso del capital.</li>
  <li><b>De seguridad:</b> protección de personas y bienes.</li>
  <li><b>Contables:</b> controles y registros (inventarios, balances, costos, estadísticas).</li>
  <li><b>Administrativas:</b> integran y coordinan a todas las anteriores (por eso influyen sobre ellas).</li></ol>`,
  k: ['Obra: <i>Administración Industrial y General</i> (1916).', '6 áreas: técnica, comercial, financiera, seguridad, contable, <b>administrativa</b> (la que coordina).', 'Pregunta 7 de la guía: áreas + aporte al proceso administrativo.'],
  q: [['U1A', 75, 'Henri Fayol es considerado el padre de la administración moderna'], ['U1A', 76, 'las actividades administrativas coordinan y sincronizan las actividades anteriores']],
  rel: ['fayol-proceso', 'fayol-principios', 'taylor', 'departamentalizacion'] });

m.c({ id: 'fayol-proceso', t: 'Aporte de Fayol al proceso administrativo (POCCC)',
  r: 'Fayol es el autor original del proceso administrativo: prever, organizar, dirigir, coordinar y controlar.',
  a: 'Henri Fayol',
  d: `<ul><li><b>Prever:</b> evaluar el futuro mediante un programa (dio origen a la <b>planeación</b>).</li>
  <li><b>Organizar:</b> movilizar recursos humanos y materiales para poner el plan en acción.</li>
  <li><b>Dirigir:</b> orientar a los empleados y conseguir que las tareas se cumplan.</li>
  <li><b>Coordinar:</b> unificar y armonizar actividades y esfuerzos.</li>
  <li><b>Controlar:</b> verificar que las tareas se cumplan según las reglas establecidas.</li></ul>`,
  k: ['POCCC = Prever, Organizar, Coordinar (Comandar/Dirigir), Controlar.', 'Primer sistema de funciones interrelacionadas del administrador.'],
  q: [['U1A', 77, 'Fayol fue el primero en proponer un sistema de funciones interrelacionadas que describía las funciones que lleva a cabo quien administra.']],
  rel: ['proceso-adm', 'fayol-tga'] });

m.c({ id: 'fayol-principios', t: 'Los 14 principios de la administración de Fayol',
  r: 'División del trabajo, autoridad, disciplina, unidad de mando, unidad de dirección, subordinación del interés individual, remuneración, centralización, jerarquía, orden, equidad, estabilidad del personal, iniciativa y espíritu de equipo.',
  a: 'Henri Fayol',
  d: `<ol><li><b>División del trabajo:</b> la especialización aumenta la eficiencia.</li><li><b>Autoridad:</b> derecho a dar órdenes.</li><li><b>Disciplina:</b> respetar las normas.</li><li><b>Unidad de mando:</b> cada empleado recibe órdenes de un solo superior.</li><li><b>Unidad de dirección:</b> un solo plan de acción.</li><li><b>Subordinación del interés individual al general.</b></li><li><b>Remuneración:</b> salario justo.</li><li><b>Centralización:</b> grado de participación de los subordinados en las decisiones.</li><li><b>Jerarquía:</b> línea de autoridad de arriba abajo.</li><li><b>Orden:</b> personas y materiales en el lugar y momento adecuados.</li><li><b>Equidad:</b> amabilidad y justicia.</li><li><b>Estabilidad del personal.</b></li><li><b>Iniciativa.</b></li><li><b>Espíritu de equipo.</b></li></ol>`,
  k: ['Siguen vigentes en la práctica contemporánea.', 'Unidad de mando ≠ unidad de dirección (una es "un jefe", la otra "un plan").'],
  q: [['U1A', 78, 'Los principios generales enunciados por Fayol aún son considerados, por gran parte de los administradores, útiles para la práctica contemporánea de la administración']],
  rel: ['fayol-tga', 'cadena-mando', 'centralizacion', 'especializacion'] });

m.c({ id: 'weber', t: 'Max Weber y la teoría de la burocracia',
  r: 'Para Weber la burocracia es la forma más eficiente de organización: autoridad bien definida, reglas claras, impersonalidad, competencia técnica, división del trabajo y selección formal.',
  a: 'Max Weber (1864–1920)',
  d: `<p>Filósofo, economista y sociólogo alemán, fundador del estudio moderno de la sociología y la administración pública. La burocracia enfatiza <b>racionalidad, previsibilidad, impersonalidad, competencia técnica y autoridad</b>. Es <b>precisa, rápida, uniforme</b> y ahorra costos. Su objetivo: resolver los problemas de la sociedad y, por extensión, de la empresa.</p>
  <p><b>Características (una burocracia debe contar con):</b></p><ul>
  <li><b>División del trabajo:</b> tareas sencillas, rutinarias y bien definidas.</li>
  <li><b>Jerarquía de autoridad:</b> clara cadena de mando.</li>
  <li><b>Selección formal:</b> según habilidades técnicas.</li>
  <li><b>Normas y reglamentos formales:</b> reglas escritas y procedimientos estándar.</li>
  <li><b>Impersonalidad:</b> reglas y controles uniformes, no según las personas.</li>
  <li><b>Orientación profesional:</b> gerentes profesionales, no dueños.</li></ul>`,
  k: ['Burocracia en sentido técnico = organización racional y eficiente (no el sentido negativo cotidiano).', '6 características: división del trabajo, jerarquía, selección formal, normas, impersonalidad, orientación profesional.', 'Pregunta 8 de la guía; TP1 pide analizar si conviene burocratizar a Design Iluminación (empresa familiar con privilegios y discusiones).'],
  q: [['U1A', 79, 'Según él, la burocracia es la forma más eficiente de organización, y ésta cuenta con una línea bien definida de autoridad.'], ['U1A', 80, null]],
  rel: ['modelo-clasico', 'formalizacion', 'liderazgo-burocratico', 'mintzberg'] });

/* ---------- Conductual / cuantitativo ---------- */
m.c({ id: 'modelo-conductual', t: 'Modelo conductual y comportamiento organizacional',
  r: 'Analiza la administración enfocándose en las personas; estudia el comportamiento en el trabajo (CO). Primeros partidarios: Robert Owen, Hugo Munsterberg, Mary Parker Follett y Chester Barnard.',
  a: 'Owen · Munsterberg · Follett · Barnard',
  d: `<p>Todos creían que <b>las personas son el activo más importante</b> de la organización. Buena parte de lo que hacen hoy los gerentes (motivar, liderar, crear confianza, trabajo en equipo, manejar conflictos) proviene de la investigación del CO.</p>
  <table><tr><th>Autor</th><th>Aporte</th></tr>
  <tr><td><b>Robert Owen</b> (fines s. XVIII)</td><td>Preocupado por condiciones laborales deplorables; propuso un ámbito laboral ideal; dinero gastado en mejorar el trabajo = buena inversión.</td></tr>
  <tr><td><b>Hugo Munsterberg</b> (princ. s. XX)</td><td>Pionero de la psicología industrial; pruebas psicológicas para seleccionar empleados; teoría del aprendizaje para capacitar.</td></tr>
  <tr><td><b>Mary Parker Follett</b> (princ. s. XX)</td><td>Las organizaciones pueden analizarse desde el comportamiento individual y grupal; ideas más orientadas a la gente; ética grupal.</td></tr>
  <tr><td><b>Chester Barnard</b> (década 1930)</td><td>Las organizaciones son sistemas sociales que requieren cooperación; los gerentes deben comunicar y estimular; primero en decir que son sistemas abiertos.</td></tr></table>
  <p>Sus ideas fundaron la selección de personal, los programas de motivación y los equipos de trabajo.</p>`,
  k: ['Pregunta 9 de la guía: qué es + primeros partidarios.', 'Owen, Munsterberg, Follett, Barnard.', 'El gran aporte empírico: estudios de Hawthorne.'],
  q: [['U1A', 82, 'todos ellos creían que las personas constituyen el activo más importante de la organización y que deben ser manejadas en consecuencia.'], ['U1A', 83, null]],
  rel: ['hawthorne', 'co-def', 'motivacion'] });

m.c({ id: 'hawthorne', t: 'Estudios de Hawthorne',
  r: 'Investigaciones en Western Electric (Cicero, Illinois, 1924–1932) que mostraron que las normas sociales y la aceptación del grupo influyen en la productividad más que los incentivos económicos.',
  a: 'Elton Mayo y equipo de Harvard (desde 1927)',
  d: `<p>Comenzaron en 1924 como un experimento de <b>administración científica</b>: medir el efecto de la <b>iluminación</b> sobre la productividad. Como los resultados no se explicaban por la luz, en 1927 se sumó <b>Elton Mayo</b> (Harvard) hasta 1932: rediseño de tareas, cambios de jornada, descansos, salarios individuales vs. grupales.</p>
  <p><b>Conclusiones:</b> el plan de incentivos tenía <b>menos efecto</b> que la <b>presión, la aceptación y la seguridad grupales</b>; las <b>normas sociales o grupales</b> son determinantes clave del comportamiento individual. Esto dio más importancia al factor humano en la administración.</p>`,
  k: ['Lugar: Western Electric Company, Cicero (Illinois).', 'Empezó estudiando iluminación (enfoque científico) y terminó descubriendo el factor humano.', 'Conclusión: el grupo pesa más que el dinero.', 'Es el aporte más importante al modelo del CO.'],
  q: [['U1A', 81, 'Los investigadores concluyeron que las normas sociales o grupales constituían determinantes clave del comportamiento laboral individual.'], ['U1A', 84, 'La intención era examinar el efecto que tenían varios niveles de iluminación en la productividad de los trabajadores.']],
  rel: ['modelo-conductual', 'grupos', 'propiedades-grupos'] });

m.c({ id: 'drucker', t: 'Peter Drucker',
  r: 'Considerado el padre del Management como disciplina; introdujo la estrategia (¿Qué es nuestro negocio? ¿Qué debería ser?) y la administración por objetivos y por resultados.',
  a: 'Peter Drucker (Viena 1909 – 2005)',
  d: `<p>Junto con Taylor y Fayol, pilar del pensamiento administrativo; líder de los "gurús" americanos. Para él la estrategia responde a dos preguntas: <b>¿Qué es nuestro negocio? ¿Qué debería ser?</b></p>
  <p><b>Principales aportes:</b></p><ul><li>Descentralización como principio de efectividad y llave de la productividad.</li><li>Alta calidad en la administración de personal.</li><li>Educación y desarrollo del administrador.</li><li>Información de calidad como llave de las decisiones.</li><li>Énfasis en la mercadotecnia.</li><li>Planeación a largo plazo.</li><li><b>Administración por objetivos</b> y <b>por resultados</b>.</li><li>Las organizaciones con fines de lucro son estructuras humanas y sociales más que económicas.</li></ul>`,
  k: ['Pregunta 11 de la guía.', 'Padre del Management; estrategia; APO (administración por objetivos).', 'Frase citada en U3: "la mejor manera de predecir el futuro es crearlo".'],
  q: [['U1A', 85, 'Es considerado ampliamente como el padre del Management como disciplina'], ['U1A', 86, null]],
  rel: ['adm-estrategica', 'objetivos', 'centralizacion', 'informacion'] });

m.c({ id: 'modelo-cuantitativo', t: 'Modelo cuantitativo (1940–1950)',
  r: 'También llamado investigación de operaciones o ciencia de la administración: aplica estadística, modelos de optimización, información y simulación para mejorar las decisiones.',
  d: `<p>Evolucionó de métodos matemáticos y estadísticos usados para problemas de <b>logística y control de calidad en la Segunda Guerra Mundial</b>.</p>
  <p><b>Áreas donde se usa:</b> programación lineal (asignación de recursos), análisis de rutas críticas (programación del trabajo), modelo de cantidad económica de pedido (inventarios óptimos) y, con mucha frecuencia, la <b>administración de la calidad total</b>.</p>`,
  k: ['Pregunta 12 de la guía: qué es + áreas (asignación de recursos, programación, inventarios, calidad total).', 'Origen: Segunda Guerra Mundial.'],
  q: [['U1A', 87, 'Se enfoca en mejorar la toma de decisiones de los gerentes mediante la aplicación de: estadística, modelos de optimización e información, y simulación por computadoras.'], ['U1A', 88, 'Otra área en donde estas técnicas se emplean con frecuencia es la administración de la calidad total.']],
  rel: ['tqm', 'decision-def', 'ia-gestion'] });

m.c({ id: 'tqm', t: 'Administración de la calidad total (TQM)',
  r: 'Filosofía administrativa de mejora continua orientada a las necesidades y expectativas del cliente, impulsada por Deming y Juran.',
  a: 'W. Edwards Deming · Joseph M. Juran',
  d: `<p>Ideas de los años 50 que en EE.UU. tuvieron pocos adeptos pero fueron adoptadas con entusiasmo en <b>Japón</b>; cuando las empresas japonesas superaron en calidad a las estadounidenses, Occidente las adoptó (revolución de la calidad de los 80–90).</p>
  <p><b>Características:</b></p><ol><li>Intenso enfoque en el cliente (externo e interno).</li><li>Interés en la mejora continua ("muy bien" no es suficiente).</li><li>Enfoque en los procesos.</li><li>Mejora de la calidad de todo lo que hace la organización.</li><li>Mediciones precisas (técnicas estadísticas, estándares, causas raíz).</li><li>Empoderamiento de los empleados (equipos de trabajo).</li></ol>`,
  k: ['TQM = mejora continua + foco en el cliente.', '6 características: cliente, mejora continua, procesos, todo, medición, empoderamiento.', 'Se conecta con el ciclo PDCA de Deming (U5).'],
  q: [['U1A', 88, 'La administración de la calidad total (o TQM por sus siglas en inglés) es una filosofía administrativa para la mejora continua y para responder a las necesidades y expectativas del cliente.'], ['U1A', 89, null]],
  rel: ['modelo-cuantitativo', 'mejora-continua', 'empowerment'] });

/* ---------- Contemporáneos ---------- */
m.c({ id: 'contemporaneos', t: 'Modelos contemporáneos (1960 – actualidad)',
  r: 'Desde 1960 se toma en cuenta lo que ocurre fuera de los límites de la organización; comprenden el modelo sistémico y el de contingencias.',
  d: `<p>Los enfoques anteriores miraban "hacia adentro". Los contemporáneos incorporan el <b>ambiente externo</b>. Dos perspectivas: <b>sistémica</b> (la organización como sistema abierto, origen en la TGS de Bertalanffy) y <b>de contingencias</b> (no hay una única mejor forma; depende de la situación).</p>`,
  k: ['Pregunta 13 de la guía: características y aportes.', 'Aporte central: mirar el entorno.', 'Clásicos: "una mejor forma"; contingencia: "depende".'],
  q: [['U1A', 90, 'A partir de la década de 1960, los investigadores de temas administrativos comenzaron a tomar en cuenta lo que ocurre en el ambiente fuera de los límites de la organización.']],
  rel: ['enfoque-sistemico', 'contingencias', 'tgs', 'modelo-clasico'] });

m.c({ id: 'enfoque-sistemico', t: 'Enfoque sistémico en administración',
  r: 'Ve a la organización como un todo interrelacionado y abierto al medio: la coordinación de las partes es esencial, las decisiones de un área afectan a otras y hay que adaptarse a los cambios externos.',
  d: `<p>Un sistema es un todo unitario organizado, compuesto por dos o más partes interdependientes. El aporte más importante: considerar a la organización como <b>un todo interrelacionado</b> y tener en cuenta la <b>importancia del medio</b>. Amplió la visión frente al antiguo enfoque de <b>sistema cerrado</b>.</p>
  <p><b>Implicaciones:</b></p><ul><li>La coordinación de las partes es esencial.</li><li>Las decisiones de un área afectan a otras.</li><li>Las organizaciones no están aisladas: deben adaptarse a los cambios externos.</li></ul>`,
  k: ['Sistema abierto vs. cerrado.', '3 implicaciones: coordinación, interdependencia, adaptación.'],
  q: [['U1A', 91, 'El aporte más importante en el análisis de la organización, consistió en considerarla como un todo interrelacionado y tener en cuenta la importancia del medio en su comportamiento.'], ['U1A', 93, null]],
  rel: ['tgs', 'org-sistema-abierto', 'contemporaneos'] });

m.c({ id: 'contingencias', t: 'Modelo de contingencias (situacional)',
  r: 'Las organizaciones son diferentes, enfrentan situaciones distintas y requieren formas de administración específicas: "si… entonces".',
  a: 'Fred Fiedler · William Dill · William Starbuck · James Thompson · Paul Lawrence · Jay Lorsch · Tom Burns',
  d: `<p>En las empresas no hay nada absoluto: la administración debe adaptarse a las condiciones del ambiente. Se expresa con la fórmula <b>"si ésta es la situación, entonces ésta es la mejor forma de manejarla"</b>. Es el resultado de la evolución de las teorías administrativas.</p>
  <p><b>Variables generales de contingencia:</b></p><ul>
  <li><b>Tamaño:</b> a mayor tamaño, más problemas de coordinación.</li>
  <li><b>Tecnología rutinaria:</b> requiere estructuras, liderazgo y control distintos a la tecnología personalizada.</li>
  <li><b>Incertidumbre ambiental:</b> lo que sirve en un entorno estable puede fallar en uno cambiante.</li>
  <li><b>Diferencias individuales:</b> deseos de crecimiento, autonomía, tolerancia a la ambigüedad, expectativas.</li></ul>`,
  k: ['Fórmula: <b>si… entonces</b>.', '4 variables: tamaño, tecnología, incertidumbre ambiental, diferencias individuales.', 'Mismas variables que deciden mecanicista vs. orgánica (U3).', 'TP1 ej. 4: planes de contingencia (incendio, caída de ventas, insolvencia).'],
  q: [['U1A', 94, 'propone que las organizaciones son diferentes, que enfrentan situaciones (contingencias) distintas y que requieren formas de administración específicas.'], ['U1A', 97, null]],
  rel: ['contemporaneos', 'mecanicista-organica', 'vuca', 'escenarios'] });

m.c({ id: 'management30', t: 'Management 3.0',
  r: 'Modelo que entiende a la organización como sistema complejo y a las personas como motor de innovación: autoorganización, mejora continua y decisiones descentralizadas.',
  a: 'Jurgen Appelo (2011)',
  d: `<ul><li><b>Autoorganización del equipo:</b> mejora la colaboración y la adaptación.</li><li><b>Mejora continua</b> de procesos y resultados.</li><li><b>Impacto:</b> decisiones descentralizadas, equipos autónomos, mayor motivación colectiva.</li></ul>
  <p>Apuesta por un liderazgo colaborativo, humano y sostenible.</p>`,
  k: ['Personas = motor de innovación.', 'Autoorganización + descentralización.', 'TP1: proponer acciones de Management 3.0 para reducir conflictos en Design Iluminación.'],
  q: [['U1A', 99, 'Modelo que entiende la organización como un sistema complejo y reconoce a las personas como motor de innovación.']],
  rel: ['liderazgo-agil', 'empowerment', 'estructura-horizontal'] });

m.c({ id: 'liderazgo-agil', t: 'Liderazgo ágil (y adaptativo)',
  r: 'Conducción basada en flexibilidad, acompañamiento y confianza (no control rígido): equipos autónomos, decisiones distribuidas, ciclos cortos y aprendizaje continuo.',
  a: 'Denning (2018) · Heifetz, Grashow y Linsky (2009, adaptativo)',
  d: `<p><b>Ágil:</b> impulsa equipos autónomos, decisiones distribuidas y cultura de aprendizaje constante; capacidad de adaptación y comunicación abierta. Características (U4): entrega incremental de valor, retroalimentación rápida, orientación al cliente.</p>
  <p><b>Adaptativo:</b> moviliza a las personas frente a desafíos complejos e inciertos, distinguiendo <b>problemas técnicos</b> de <b>problemas adaptativos</b>. Elementos: diagnóstico del contexto, involucramiento de múltiples actores, gestión de tensiones y aprendizaje colectivo.</p>
  <p><b>Diferencia:</b> el ágil se enfoca en la <b>innovación operativa</b>; el adaptativo, en la <b>transformación ante crisis</b>.</p>`,
  e: 'Globant ajusta proyectos semanalmente (ágil). TP4: una pyme de software con Scrum (ágil) vs. una cooperativa yerbatera que reúne productores y técnicos ante una sequía (adaptativo).',
  k: ['Ser ágil = aprender y adaptarse más rápido, no solo trabajar más rápido.', 'Ágil → innovación operativa; adaptativo → crisis.'],
  q: [['U1A', 100, 'Estilo de conducción basado en la flexibilidad, acompañamiento y confianza, no en el control rígido.'], ['U4', 64, 'el ágil en la innovación operativa, el adaptativo en la transformación ante crisis.']],
  rel: ['management30', 'estilos-liderazgo', 'estructuras-agiles', 'vuca'] });

m.c({ id: 'design-thinking', t: 'Design Thinking (pensamiento de diseño)',
  r: 'Metodología de innovación centrada en el usuario que integra empatía, creatividad y prototipado rápido. Fases: empatizar, definir, idear, prototipar y testear.',
  a: 'Tim Brown (Change by Design, 2009)',
  d: `<ol><li><b>Empatizar:</b> comprender al usuario real.</li><li><b>Definir:</b> el problema.</li><li><b>Idear:</b> generar soluciones.</li><li><b>Prototipar:</b> construir versiones rápidas.</li><li><b>Testear:</b> probar con usuarios y aprender.</li></ol>
  <p>Favorece procesos innovadores y soluciones adaptadas a las personas.</p>`,
  e: 'Mercado Libre rediseñó su plataforma con Design Thinking, mejorando la experiencia del cliente.',
  k: ['5 fases: <b>E-D-I-P-T</b>.', '"La innovación requiere comprender primero al usuario real."', 'TP1 ej. 5 pide elegir una fase clave para una pyme local.'],
  q: [['U1A', 101, 'Fases: Empatizar, definir, idear, prototipar y testear']],
  rel: ['management30', 'estructuras-agiles'] });

/* ---------- TGS (Parte 2) ---------- */
m.c({ id: 'tgs', t: 'Teoría General de Sistemas (TGS)',
  r: 'Formulada por Ludwig von Bertalanffy (1954): un sistema se caracteriza por las interacciones de sus componentes y su no linealidad; exige una mirada holística.',
  a: 'Ludwig von Bertalanffy · Thomas Kuhn',
  d: `<p>Desde Descartes, el método científico suponía que un sistema podía dividirse en componentes para analizarlos por separado y que estaban ubicados linealmente. <b>Bertalanffy</b> sostuvo que ambas suposiciones eran erróneas: el sistema se define por las <b>interacciones</b> y la <b>no linealidad</b>.</p>
  <ul><li><b>Bertalanffy:</b> comprender el fenómeno en su totalidad, desde un nivel superior: <b>perspectiva holística</b>.</li>
  <li><b>Kuhn:</b> conocer una parte de un sistema permite saber algo de otra parte.</li></ul>`,
  k: ['Pregunta 14 de la guía.', 'Holismo: el todo es más que la suma de las partes.', 'Rompe con el análisis cartesiano (descomponer).'],
  q: [['U1B', 3, 'un sistema se caracteriza por las interacciones de sus componentes y la no linealidad de esas interacciones.'], ['U1B', 4, 'Es el sistema que nos permite comprender plenamente el fenómeno en su totalidad donde tenemos que observarlo también desde un nivel superior: una perspectiva holística']],
  rel: ['sistema', 'filosofos', 'enfoque-sistemico', 'org-sistema-abierto'] });

m.c({ id: 'sistema', t: '¿Qué es un sistema?',
  r: 'Un todo organizado y unitario, compuesto por partes que se afectan recíprocamente a lo largo del tiempo y operan con un propósito común.',
  a: 'Ludwig von Bertalanffy · Peter Senge (La quinta disciplina)',
  d: `<ul><li><b>Bertalanffy:</b> un todo organizado o complejo; conjunto de partes que constituyen una totalidad intrincada o unitaria.</li>
  <li><b>Senge:</b> totalidad percibida cuyos elementos se aglomeran porque se afectan recíprocamente a lo largo del tiempo y operan con un propósito común.</li></ul>`,
  k: ['Partes + interdependencia + propósito común.'],
  q: [['U1B', 5, 'Un sistema es una totalidad percibida cuyos elementos se aglomeran porque se afecta recíprocamente a lo largo del tiempo y operan con un propósito común.']],
  rel: ['tgs', 'elementos-sistema'] });

m.c({ id: 'elementos-sistema', t: 'Elementos de un sistema: entradas, proceso, salidas y retroalimentación',
  r: 'Entradas (insumos del ambiente), proceso (transformación), salidas (resultados que vuelven al ambiente) y retroalimentación (acción de las salidas sobre las entradas para mantener el equilibrio).',
  d: `<ol><li><b>Entradas (inputs):</b> recursos e insumos que el sistema importa del ambiente.</li>
  <li><b>Proceso u operación:</b> núcleo que transforma entradas en salidas.</li>
  <li><b>Salidas (outputs):</b> resultado que el sistema exporta al ambiente.</li>
  <li><b>Retroalimentación (feedback):</b> acción de retorno de las salidas sobre las entradas para mantener el equilibrio.</li></ol>`,
  e: 'TP1 · Panadería "Tahona": <b>entradas</b> harina, levadura, energía, mano de obra, recetas, pedidos; <b>proceso</b> amasado, fermentado, horneado, decorado; <b>salidas</b> pan, facturas, tortas, residuos; <b>retroalimentación</b> opiniones de clientes, ventas del día, sobrantes que ajustan la producción del día siguiente.',
  k: ['Input → Proceso → Output + Feedback.', 'La retroalimentación es la base del control (U5).'],
  q: [['U1B', 7, 'Retroalimentación: significa la acción que ejercen las salidas sobre las entradas, para mantener el equilibrio en el funcionamiento del sistema.'], ['U1B', 6, null]],
  rel: ['sistema', 'org-sistema-abierto', 'sistema-control'] });

m.c({ id: 'clasif-sistemas', t: 'Clasificación de los sistemas',
  r: 'Por interacción (abiertos/cerrados), composición (abstractos/concretos), respuesta (activos, pasivos, reactivos), movilidad (estáticos, dinámicos, homeostáticos, probabilísticos), dependencia y predeterminación.',
  d: `<ul><li><b>Grado de interacción:</b> abiertos, semiabiertos, semicerrados, cerrados (no existen sistemas totalmente cerrados).</li>
  <li><b>Composición:</b> abstractos (todos sus elementos son conceptos) y concretos (al menos dos elementos son objetos).</li>
  <li><b>Capacidad de respuesta:</b> activos, pasivos y reactivos (reaccionan a estímulos).</li>
  <li><b>Movilidad interna:</b> estáticos, dinámicos, <b>homeostáticos</b> (se autorregulan, equilibrio) y probabilísticos.</li>
  <li><b>Dependencia:</b> independientes e interdependientes.</li>
  <li><b>Predeterminación:</b> determinísticos (se predicen con certeza) y probabilísticos (incertidumbre).</li></ul>`,
  k: ['No existen sistemas totalmente cerrados.', 'Homeostasis = autorregulación / equilibrio.'],
  q: [['U1B', 9, 'Aunque se debe destacar que no existen sistemas totalmente cerrados.'], ['U1B', 10, null]],
  rel: ['sistema', 'org-sistema-abierto'] });

m.c({ id: 'org-sistema-abierto', t: 'La organización como sistema abierto',
  r: 'La organización recibe insumos del entorno, los transforma y le devuelve productos, en interacción permanente con él; formalizado por Katz y Kahn (1966).',
  a: 'Katz y Kahn (1966)',
  d: `<p><b>Katz y Kahn</b> (<i>Psicología social de las organizaciones</i>) trajeron el enfoque de sistemas a las organizaciones. En una empresa son evidentes los inputs, procesos y outputs; además está formada por <b>subsistemas interrelacionados</b> (áreas, departamentos) compuestos por elementos (personas en puestos).</p>
  <p>La empresa es un <b>sistema</b> porque tiene elementos interrelacionados, y es <b>abierto</b> porque está en continua interacción con el exterior (clientes, proveedores, competencia, leyes, medio ambiente). Sus subsistemas más importantes: producción, comercial, financiero y RRHH.</p>`,
  k: ['Autores: Katz y Kahn.', '"No se puede entender la empresa sin tener en cuenta su entorno."'],
  q: [['U1B', 11, 'El enfoque de sistemas fue "formalmente" traído al contexto de las organizaciones por Katz y Kahn (1966)'], ['U1B', 51, 'Al relacionarse con su entorno se dice que la empresa es un sistema abierto.']],
  rel: ['elementos-sistema', 'kast-rosenzweig', 'entorno', 'enfoque-sistemico'] });

m.c({ id: 'kast-rosenzweig', t: 'Modelo de Kast y Rosenzweig: los cinco subsistemas',
  r: 'Modelo sistémico (1973) que ve a cada organización como subsistema del sistema social, compuesta por cinco subsistemas: objetivos y valores, técnico, psicosocial, estructural y administrativo.',
  a: 'Fremont E. Kast y James E. Rosenzweig (1973)',
  d: `<p>Cada organización es un subsistema del sistema social (su entorno), del cual depende su supervivencia. El entorno se divide en <b>social o genérico</b> (afecta a todas) y <b>específico</b> (afecta directamente a la empresa).</p>
  <table><tr><th>Subsistema</th><th>Incluye</th></tr>
  <tr><td><b>Objetivos y valores</b></td><td>Cultura, filosofía, objetivos generales, de grupo e individuales</td></tr>
  <tr><td><b>Técnico</b></td><td>Conocimientos, técnicas, instalaciones, equipos</td></tr>
  <tr><td><b>Psicosocial</b></td><td>Psicología, recursos humanos, relaciones interpersonales</td></tr>
  <tr><td><b>Estructural</b></td><td>Tareas, flujo de trabajo, autoridad, grupos de trabajo, reglas, procedimientos</td></tr>
  <tr><td><b>Administrativo</b> (central)</td><td>Fijación de objetivos, planeación, integración, organización, implementación, control</td></tr></table>
  <p>El <b>administrativo</b> está en el centro y relaciona a los otros cuatro.</p>`,
  k: ['Pregunta 15 de la guía.', '5 subsistemas: <b>Objetivos y valores · Técnico · Psicosocial · Estructural · Administrativo</b>.', 'El administrativo coordina a los demás.', 'TP1: reconocerlos en la panadería Tahona.'],
  e: 'Panadería: objetivos y valores (calidad artesanal), técnico (hornos, recetas), psicosocial (clima entre panaderos), estructural (turnos, tareas), administrativo (el dueño planifica compras y controla ventas).',
  q: [['U1B', 13, 'Los autores parten de la idea de que cada organización es un subsistema del sistema social, que constituye su entorno'], ['U1B', 15, null]],
  rel: ['org-sistema-abierto', 'entorno', 'cultura-org', 'estructura-org'] });

/* ---------- Entorno ---------- */
m.c({ id: 'entorno', t: 'Entorno general y entorno específico',
  r: 'El entorno específico son los factores externos estrechamente relacionados con la empresa (proveedores, clientes, competidores, financieras, administraciones públicas, mercado laboral, comunidad); el general, factores más amplios y menos controlables.',
  d: `<p><b>Entorno específico</b> (influencia directa): proveedores, clientes, competidores, entidades financieras, administraciones públicas, mercado laboral (costos salariales, cualificación) y comunidad.</p>
  <p><b>Entorno general</b> (macroentorno): factores no tan directamente vinculados pero muchas veces decisivos; más difícil de controlar. Hay que analizarlo y seguirlo para anticipar oportunidades y amenazas. Se analiza con <b>PESTEL</b>.</p>`,
  k: ['Específico = micro (directo). General = macro (indirecto) → PESTEL.', 'TP1 ej. 4 (cabañas en Misiones) pide analizar factores del entorno general.'],
  q: [['U1B', 53, 'Este entorno comprende aquellos elementos externos a la empresa que están relacionados estrechamente con ella y, por tanto, tienen una influencia muy directa.'], ['U1B', 54, 'Este entorno es más difícil de controlar, pues depende de factores que están fuera del alcance de la empresa.']],
  rel: ['pestel', 'stakeholders', 'porter-5f', 'kast-rosenzweig'] });

m.c({ id: 'pestel', t: 'Análisis PESTEL',
  r: 'Herramienta estratégica (Aguilar, 1967) para comprender el macroentorno: factores Políticos, Económicos, Sociales, Tecnológicos, Ecológicos y Legales.',
  a: 'Aguilar (1967)',
  d: `<p>Permite anticipar oportunidades y amenazas y favorece la adaptación. Es un modelo introductorio de la planificación estratégica y un <b>insumo clave del FODA</b> (alimenta las O y las A).</p>`,
  e: 'Pyme yerbatera que quiere exportar: retenciones y política comercial (P), inflación y crédito (E), consumo saludable (S), e-commerce (T), certificaciones ambientales (E), normativa de exportación (L).',
  k: ['P-E-S-T-E-L.', 'Mira el <b>macroentorno</b>.', 'Insumo del FODA (oportunidades y amenazas).'],
  q: [['U1B', 17, 'Examina factores Políticos, Económicos, Sociales, Tecnológicos, Ecológicos y Legales que influyen en la toma de decisiones.']],
  rel: ['entorno', 'foda', 'planeamiento-estrategico'] });

m.c({ id: 'stakeholders', t: 'Stakeholders (grupos de interés)',
  r: 'Grupos o individuos que pueden afectar o ser afectados por los objetivos de la organización (Freeman, 1984); pueden ser internos o externos.',
  a: 'R. Edward Freeman (1984)',
  d: `<ul><li><b>Internos:</b> accionistas, directivos, empleados.</li><li><b>Externos:</b> clientes, proveedores, comunidad, Estado, sindicatos.</li></ul>
  <p>La gestión moderna requiere <b>mapear y priorizar</b> stakeholders, equilibrando intereses a veces contradictorios.</p>`,
  e: 'Cooperativa Tabacalera de Misiones: productores asociados (internos) y Estado provincial (externo).',
  k: ['Afectan o son afectados.', 'Internos vs. externos.'],
  q: [['U1B', 19, 'quien definió a los grupos o individuos que pueden afectar o ser afectados por los objetivos de la organización.']],
  rel: ['gobernanza', 'rse', 'entorno'] });

m.c({ id: 'gobernanza', t: 'Gobernanza corporativa',
  r: 'Mecanismos que regulan la dirección y el control de las organizaciones para asegurar transparencia, rendición de cuentas y legitimidad ante los stakeholders.',
  a: 'Cadbury Report (1992)',
  d: `<p>Se sostiene en <b>equidad, responsabilidad y ética</b>. Hoy se articula con los estándares <b>ESG</b> (Environmental, Social, Governance).</p>`,
  e: 'La Cooperativa de Puerto Rico (Misiones): participación de socios en asambleas y comisiones; transparencia en decisiones e inversiones.',
  k: ['Transparencia + rendición de cuentas + legitimidad.', 'La G de ESG.'],
  q: [['U1B', 21, 'Busca asegurar transparencia, rendición de cuentas y legitimidad frente a los stakeholders.']],
  rel: ['stakeholders', 'control-estrategico', 'rse'] });

/* ---------- Organizaciones y empresas ---------- */
m.c({ id: 'organizacion-def', t: 'Concepto de organización',
  r: 'Sistema de actividades conscientemente coordinadas de dos o más personas, que existe cuando hay personas capaces de comunicarse, dispuestas a actuar juntas para un objetivo común.',
  a: 'Talcott Parsons · Amitai Etzioni · Jorge Etkin',
  d: `<p>Las organizaciones existen para que las personas logren objetivos que <b>no podrían lograr de manera aislada</b>.</p>
  <ul><li><b>Parsons:</b> unidades sociales deliberadamente construidas para alcanzar fines específicos.</li>
  <li><b>Etzioni:</b> agrega división del trabajo, del poder y de la responsabilidad; centros de poder; sustitución del personal.</li>
  <li><b>Etkin:</b> construcciones sociales con funcionamiento formalizado, orientadas a propósitos y culturalmente aceptadas por el medio.</li></ul>`,
  k: ['3 condiciones: comunicación + voluntad de actuar juntos + objetivo común.', 'Pregunta 36 (U3) retoma organización formal e informal.'],
  q: [['U1B', 22, 'Es un sistema de actividades conscientemente coordinadas formado por dos o más personas.'], ['U1B', 23, null]],
  rel: ['org-caracteristicas', 'org-formal-informal', 'tipos-org'] });

m.c({ id: 'org-caracteristicas', t: 'Características de las organizaciones',
  r: 'Grupo de personas, fines/objetivos, actividades, sustitución de personal, división del trabajo y del poder, orden normativo, límites y centros de poder.',
  d: `<ul><li><b>Grupo de personas</b> (dos o más, por voluntad conjunta o por ley).</li><li><b>Fines, objetivos, metas</b> (organizacionales, grupales, individuales).</li><li><b>Actividades:</b> tareas agrupadas por afinidad.</li>
  <li><b>Sustitución de personal:</b> la gente cambia pero la organización sigue.</li><li><b>División del trabajo, del poder y de la responsabilidad en las comunicaciones.</b></li>
  <li><b>Orden normativo:</b> normas y procedimientos (vinculado a la estructura).</li><li><b>Límites</b> que la separan del contexto (no siempre nítidos).</li>
  <li><b>Centros de poder:</b> no solo la autoridad formal; también influencias externas a la estructura (ej. delegados gremiales).</li></ul>`,
  k: ['8 características.', 'Sustitución de personal = la organización trasciende a sus miembros.'],
  q: [['U1B', 24, null], ['U1B', 25, 'Centros de poder: en las organizaciones no solamente existen relaciones de poder por la autoridad que emana de quienes ocupan puestos']],
  rel: ['organizacion-def'] });

m.c({ id: 'tipos-org', t: 'Tipos de organizaciones: empresas, OSC, organismos públicos y cooperativas',
  r: 'Empresas (con fines de lucro), organizaciones de la sociedad civil/ONG/tercer sector, organismos públicos (creados por el Estado) y cooperativas (económicas pero sin espíritu de lucro).',
  d: `<ul><li><b>Empresa:</b> genera ganancias para sus miembros; coordina capital y trabajo y produce/comercializa bienes y servicios en un marco de riesgo.</li>
  <li><b>Organizaciones de la sociedad civil</b> (ONG, tercer sector): privadas y voluntarias; no son empresas ni Estado. Actúan en el sistema social (clubes, fundaciones, mutuales) o sobre el político/económico (partidos, sindicatos, colegios profesionales, cámaras).</li>
  <li><b>Organismos públicos:</b> creados por el Estado en sus 3 niveles (nacional, provincial, municipal) y 3 poderes.</li>
  <li><b>Cooperativas:</b> pertenecen al sistema económico pero sin espíritu de lucro; decisiones y funcionamiento interno distintos; buscan bienestar común.</li></ul>`,
  k: ['Tercer sector = ni Estado ni mercado.', 'Cooperativa: económica + sin fin de lucro.'],
  q: [['U1B', 28, 'Se las denomina del Tercer Sector precisamente porque no son empresas, ni forman parte del Estado.'], ['U1B', 29, null]],
  rel: ['clasif-org', 'empresa'] });

m.c({ id: 'clasif-org', t: 'Clasificación de organizaciones: fines, formalidad y centralización',
  r: 'Según sus fines (con o sin fines de lucro), su formalidad (formales o informales) y su grado de centralización (centralizadas o descentralizadas).',
  a: 'Hitt, Black y Porter',
  d: `<ul><li><b>Fines:</b> con fines de lucro (utilidad para dueños/accionistas) o sin fines de lucro (cumplir un rol social: ejército, Iglesia, servicios públicos, ONG).</li>
  <li><b>Formalidad:</b> formales (estructuras y sistemas oficiales: lineal, funcional, línea-staff, comités) o informales (medios no oficiales que influyen). Todas tienen algo de ambas.</li>
  <li><b>Centralización:</b> centralizadas (la autoridad se concentra arriba) o descentralizadas (se delega hasta donde sea posible).</li></ul>
  <p>Las dimensiones se combinan: puede haber organizaciones muy formales y centralizadas, o formales pero descentralizadas.</p>`,
  k: ['3 criterios: fines, formalidad, centralización.', 'TP1 ej. 3: clasificar 5 organizaciones de la provincia.'],
  q: [['U1B', 33, 'Se puede tener una organización muy formal que esté altamente centralizada, aunque también una organización formal que esté bastante descentralizada.']],
  rel: ['tipos-org', 'org-formal-informal', 'centralizacion'] });

m.c({ id: 'empresa', t: 'La empresa: definición, funciones y objetivos',
  r: 'Entidad social compuesta por elementos que interactúan entre sí y con el entorno para conseguir sus objetivos; crea valor y cumple una función social.',
  a: 'Mendoza (2002)',
  d: `<p><b>Visión económica:</b> conjunto de recursos que se transforman en productos demandados. <b>Visión administrativa:</b> entidad social de elementos que interactúan entre sí y con el entorno.</p>
  <p><b>Funciones:</b> creación de valor (productos y servicios) y función social (ingresos, salarios, avance tecnológico).</p>
  <p><b>Objetivos:</b> máximo beneficio (el más importante, de él depende la supervivencia), crecimiento, satisfacción de clientes, calidad, supervivencia (en crisis) y objetivos sociales.</p>`,
  k: ['Beneficio = ingresos − gastos.', '6 objetivos: beneficio, crecimiento, clientes, calidad, supervivencia, sociales.'],
  q: [['U1B', 35, 'la empresa puede definirse como una entidad social compuesta por un conjunto de elementos que interactúan entre sí y con el entorno, para la consecución de sus objetivos'], ['U1B', 37, null]],
  rel: ['elementos-empresa', 'clasif-empresas', 'tipos-org'] });

m.c({ id: 'elementos-empresa', t: 'Elementos básicos de la empresa',
  r: 'Humanos (trabajadores y empresario), materiales (recursos naturales y capital físico) e inmateriales (marca, imagen, estructura, know how).',
  d: `<ul><li><b>Humanos:</b> trabajadores (mano de obra) y empresario (coordina y asume el riesgo).</li>
  <li><b>Materiales:</b> recursos naturales (materias primas) y capital físico (máquinas, computadoras, vehículos).</li>
  <li><b>Inmateriales:</b> marcas, imagen, prestigio, estructura organizativa, experiencia acumulada (<i>know how</i>).</li></ul>`,
  k: ['Humanos · Materiales · Inmateriales.', 'TP1 ej. 2 (empresa de turismo) pide describirlos.'],
  q: [['U1B', 39, null], ['U1B', 40, 'Este grupo comprende aspectos difíciles de valorar pero en muchos casos importantísimos para la empresa.']],
  rel: ['empresa'] });

m.c({ id: 'clasif-empresas', t: 'Clasificación de las empresas',
  r: 'Por sector (primario, secundario, terciario, cuaternario), forma jurídica (unipersonal o sociedades), tamaño (micro, pyme, grande), propiedad del capital (pública, privada, mixta), ámbito geográfico y nacionalidad.',
  d: `<ul><li><b>Sector:</b> primarias (extracción: minería, agro, pesca), secundarias (transformación/fabricación), terciarias (servicios y comercio, sin transformar), cuaternarias (economía del conocimiento: I+D, informática, telecomunicaciones).</li>
  <li><b>Forma jurídica:</b> <b>unipersonales</b> (un solo dueño, <b>responsabilidad ilimitada</b>: responde con sus bienes personales) y <b>sociedades</b> (Ley 19.550: S.A., S.R.L., S.A.S.; además cooperativas y UTE).</li>
  <li><b>Tamaño:</b> según ventas y personal (Res. 30/2024 SIYDP); quien supera los topes es grande.</li>
  <li><b>Propiedad del capital:</b> pública, privada, mixta (cualquier proporción).</li>
  <li><b>Ámbito:</b> local, provincial, regional, nacional, multinacional.</li>
  <li><b>Nacionalidad:</b> nacional o extranjera según el origen del capital.</li></ul>`,
  k: ['Agencia de viajes = sector <b>terciario</b> (TP1).', 'Responsabilidad ilimitada frente a deudas = <b>empresa unipersonal</b> (TP1).', 'Unipersonal cuenta dueños, no empleados.'],
  q: [['U1B', 43, 'En las empresas unipersonales la responsabilidad es ilimitada'], ['U1B', 42, null]],
  rel: ['empresa', 'tipos-org'] });

m.c({ id: 'cultura-empresarial', t: 'Cultura empresarial: misión, valores y políticas',
  r: 'Conjunto de valores compartidos que deben asumir todos los integrantes; sus elementos son la misión, los valores y las políticas.',
  d: `<p>Influye en la comunicación, la autonomía, la contratación y el trato con los clientes.</p>
  <ul><li><b>Misión:</b> propósito último, razón de ser (ej.: Mercedes Benz, vehículos de máxima calidad).</li>
  <li><b>Valores:</b> cualidades que influyen en el comportamiento (ej.: ética).</li>
  <li><b>Políticas:</b> líneas de acción que definen la identidad (ej.: igualdad de oportunidades).</li></ul>`,
  k: ['Misión · Valores · Políticas.', 'Se profundiza en U4 (Schein).'],
  e: 'TP1 ej. 5: Rosario Muñoz tiene tiendas que trabajan muy distinto → problema de cultura: definir misión y valores comunes, manual de atención, capacitación conjunta.',
  q: [['U1B', 55, 'La cultura empresarial está formada por un conjunto de valores compartidos, y debe ser asumida por todos sus integrantes.']],
  rel: ['cultura-org', 'imagen-corporativa', 'tipos-planes'] });

m.c({ id: 'imagen-corporativa', t: 'Imagen corporativa',
  r: 'Percepción que el público tiene de la empresa, estrechamente ligada a su cultura; se crea de forma espontánea (por su actuación) o intencionada (campañas planificadas).',
  d: `<ul><li><b>Espontánea:</b> la actuación de la empresa observada por empleados, clientes, proveedores, que se difunde.</li>
  <li><b>Intencionada:</b> campañas organizadas (publicidad, marketing); la difusión debe ser amplia.</li></ul>
  <p>Marcas y logotipos transmiten solidez y confianza.</p>`,
  k: ['Imagen = cómo nos ven; cultura = cómo somos.'],
  q: [['U1B', 57, 'La imagen es un concepto relacionado de una forma muy estrecha con la cultura empresarial.']],
  rel: ['cultura-empresarial', 'gobernanza'] });

/* ---------- RSE ---------- */
m.c({ id: 'rse', t: 'Responsabilidad Social Empresaria (RSE)',
  r: 'Forma de dirigir la empresa teniendo en cuenta el impacto de sus actividades en trabajadores, grupos de interés y en lo social, económico y ambiental; debe integrarse a todas las políticas y nacer de la alta dirección.',
  d: `<p>Su razón de ser son las <b>externalidades</b>: repercusiones de la actividad empresarial no recogidas por el mercado. Debe contener los valores de la empresa e institucionalizarse en políticas, planes y proyectos; y, sobre todo, ser un <b>deseo de la alta dirección</b>.</p>
  <p><b>Etapas de implantación:</b></p><ol><li><b>Cumplimiento de la ley:</b> cumple obligaciones legales (ej. reciclar porque la ley lo exige).</li><li><b>Reacción a las demandas de la sociedad:</b> ve la RSE como oportunidad de ganar prestigio.</li><li><b>Conciencia social:</b> incorpora valores sociales por convencimiento.</li></ol>
  <p><b>Relación con la sostenibilidad:</b> integra el triple impacto (económico, social, ambiental) y se vincula con los ODS.</p>`,
  k: ['Pregunta 16 de la guía: RSE y sostenibilidad.', 'Externalidades = origen.', '3 etapas: ley → reacción → conciencia.', 'Ética empresarial (valores) ≠ RSE (prácticas de impacto).'],
  q: [['U1B', 59, 'La Responsabilidad Social Empresarial (RSE) es una nueva forma de dirigir las empresas en la que se tiene en cuenta el impacto que genera sus actividades'], ['U1B', 61, null]],
  rel: ['rse-dimensiones', 'balance-social', 'ods', 'stakeholders', 'etica-decisiones'] });

m.c({ id: 'rse-dimensiones', t: 'Dimensiones de la RSE',
  r: 'Económica, social y ambiental, cada una con faceta interna y externa.',
  d: `<table><tr><th>Dimensión</th><th>Interna</th><th>Externa</th></tr>
  <tr><td><b>Económica</b></td><td>Valor agregado para colaboradores y accionistas con equidad y justicia</td><td>Bienes y servicios útiles, rentable para la comunidad, paga impuestos, participa en la planificación regional</td></tr>
  <tr><td><b>Social</b></td><td>Calidad de vida en el trabajo y desarrollo integral de los involucrados</td><td>Aportes (con sindicatos) para emprendimiento y desarrollo comunitario</td></tr>
  <tr><td><b>Ambiental</b></td><td>Responsabilidad sobre impactos de procesos y productos (prevenir y reparar; ahorro energético)</td><td>Preservar la herencia ecológica: economía circular, compensar emisiones, reducir residuos</td></tr></table>
  <p>"No se puede hacer todo en todo": hay que definir estrategias según lo que la empresa puede aportar y su impacto real.</p>`,
  k: ['3 dimensiones × interna/externa.', 'Triple impacto = económico + social + ambiental.'],
  q: [['U1B', 66, 'NO SE PUEDE HACER TODO EN TODO.'], ['U1B', 62, null]],
  rel: ['rse', 'ods', 'control-estrategico'] });

m.c({ id: 'balance-social', t: 'Balance Social',
  r: 'Herramienta que evalúa cuantitativa y cualitativamente el cumplimiento de la responsabilidad social de la empresa (activos y pasivos sociales, internos y externos) en un período y frente a metas.',
  d: `<p>En Argentina, la <b>Ley 25.877/2004, art. 25</b> obliga a las empresas que superan cierta cantidad de trabajadores a elaborar anualmente un balance social (condiciones de trabajo y empleo, costo laboral, prestaciones sociales). La <b>RT 36/13 de la FACPCE</b> fija los criterios de presentación. El glosario de la cátedra también lo menciona como obligatorio para cooperativas y mutuales (Ley 20.337 e INAES).</p>
  <p>Cada vez más empresas lo hacen voluntariamente: algunas por imagen, otras convencidas de que mejora la sociedad (y eso beneficia a la empresa). Conviene confrontar <b>costos y beneficios sociales</b>.</p>`,
  k: ['Pregunta 17 de la guía.', 'Mide activos y pasivos sociales.', 'Ley 25.877 art. 25 · RT 36/13 FACPCE.', 'TP1 ej. 6 (cervecería de Santa Fe): costos vs. beneficios sociales e indicadores.'],
  q: [['U1B', 67, 'El Balance Social es una herramienta de política empresaria que permite evaluar cuantitativa y cualitativamente el cumplimiento de la responsabilidad social de la empresa']],
  rel: ['rse', 'kpi', 'sroi'] });

m.c({ id: 'ods', t: 'Objetivos de Desarrollo Sostenible (ODS)',
  r: 'Agenda de 17 metas globales aprobada por la ONU en 2015 para 2030; marco para gobiernos, empresas y sociedad civil. La RSE se vincula a través del triple impacto.',
  d: `<p>Integrar los ODS fortalece la imagen institucional, atrae inversiones responsables y da competitividad. ODS destacados en el material: <b>7</b> (energía limpia), <b>8</b> (trabajo decente), <b>9</b> (industria e innovación), <b>12</b> (producción y consumo responsables), <b>13</b> (acción climática), <b>17</b> (alianzas).</p>`,
  e: 'Cooperativa Agrícola de Oberá: yerba sustentable (ODS 12 y 8). Forestales de Misiones con renovables (ODS 7) y startups de Posadas con empleo juvenil (ODS 9).',
  k: ['ONU 2015 → 2030, 17 objetivos.', 'RSE + ODS = sostenibilidad estratégica.'],
  q: [['U1B', 69, 'Los ODS fueron aprobados por Naciones Unidas en 2015 como una agenda de 17 metas globales a alcanzar en 2030.']],
  rel: ['rse', 'cultura-actual', 'sroi'] });
})();
