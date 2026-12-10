/* UNIDAD 4 — Dirección */
(function () {
const m = MATERIA('payo');

m.unidad({
  id: 'u4', n: 4, t: 'Dirección',
  sub: 'La tercera función del proceso administrativo: cómo se comportan las personas y los grupos, qué las motiva, cómo se comunican, cómo se las lidera y qué cultura y clima construye la organización.',
  fuentes: ['U4', 'TP4'],
  intro: '<p>Dirigir es influir sobre las personas para que trabajen hacia los objetivos. La unidad parte del <b>comportamiento organizacional</b> (individual: actitudes, percepción, personalidad; grupal: grupos y equipos), sigue con la <b>motivación</b> (ciclo motivacional, Maslow, Herzberg, McGregor), la <b>comunicación</b>, el <b>liderazgo</b> (Lewin, burocrático, transaccional, transformacional, ágil, empowerment, engagement) y termina con <b>cultura y clima organizacional</b>.</p><p><b>Para relacionar en el final:</b> Teoría X ↔ liderazgo autocrático/transaccional ↔ factores higiénicos; Teoría Y ↔ liderazgo democrático/transformacional ↔ factores motivacionales ↔ empowerment.</p>',
  temas: [
    { t: 'Comportamiento organizacional', items: ['co-def', 'co-disciplinas', 'co-objetivos'] },
    { t: 'Conducta individual', items: ['comp-individual', 'actitudes', 'satisfaccion', 'percepcion-aprendizaje', 'personalidad', 'mbti', 'big-five', 'rasgos-personalidad'] },
    { t: 'Grupos y equipos', items: ['grupos', 'tuckman', 'gersick', 'decisiones-grupo', 'propiedades-grupos', 'equipos-eficaces'] },
    { t: 'Motivación', items: ['motivacion', 'ciclo-motivacional', 'maslow', 'herzberg', 'maslow-herzberg', 'teoria-xy'] },
    { t: 'Comunicación', items: ['comunicacion', 'proceso-comunicacion', 'barreras-comunicacion', 'com-organizacional', 'redes-comunicacion', 'com-digital'] },
    { t: 'Liderazgo', items: ['liderazgo-def', 'estilos-liderazgo', 'liderazgo-burocratico', 'liderazgo-transaccional', 'liderazgo-transformacional', 'liderazgo-agil', 'soft-skills', 'empowerment', 'engagement'] },
    { t: 'Cultura y clima organizacional', items: ['cultura-org', 'tipos-cultura', 'formacion-cultura', 'cultura-actual', 'clima'] }
  ]
});

m.c({ id: 'co-def', t: 'Comportamiento organizacional (CO)',
  r: 'Campo de estudio que investiga el impacto de individuos, grupos y estructuras sobre el comportamiento dentro de las organizaciones, para mejorar su eficacia.',
  a: 'Stephen Robbins · Keith Davis y John Newstrom · Andrew Dubrin',
  d: `<p>Se ocupa de lo que la gente hace en una organización y cómo eso afecta el desempeño.</p>
  <ul><li><b>Robbins:</b> investiga el impacto de individuos, grupos y estructuras para aplicar el conocimiento a mejorar la eficacia.</li>
  <li><b>Davis y Newstrom / Dubrin:</b> estudio y aplicación de conocimientos sobre cómo actúan las personas en las organizaciones.</li></ul>
  <p><b>Tres áreas de estudio:</b> 1) comportamiento <b>individual</b> (actitudes, personalidad, percepción, aprendizaje); 2) <b>grupal</b> (motivación, grupos, equipos, comunicación); 3) aspectos <b>organizacionales</b> (estructura, liderazgo, cultura, política).</p>`,
  k: ['Pregunta 41 de la guía: concepto, áreas de estudio y objetivos.', 'Individual · Grupal · Organizacional.', 'Nace del modelo conductual y Hawthorne.'],
  q: [['U4', 3, 'El CO se ocupa del estudio de lo que la gente hace en una organización y la forma en que ese comportamiento afecta el desempeño de la misma'], ['U4', 4, null], ['U4', 6, null]],
  rel: ['co-disciplinas', 'co-objetivos', 'modelo-conductual'] });

m.c({ id: 'co-disciplinas', t: 'Disciplinas que contribuyen al CO',
  r: 'Psicología, sociología, psicología social, antropología y ciencia política.',
  d: `<ul><li><b>Psicología:</b> medir, explicar y cambiar el comportamiento individual.</li><li><b>Sociología:</b> las personas en relación con otros.</li><li><b>Psicología social:</b> la influencia de las personas unas sobre otras.</li><li><b>Antropología:</b> las sociedades y sus actividades (cultura).</li><li><b>Ciencia política:</b> comportamiento de individuos y grupos en el ambiente político (poder, conflicto).</li></ul>`,
  k: ['5 disciplinas.'],
  q: [['U4', 5, null]],
  rel: ['co-def', 'admin-relaciones'] });

m.c({ id: 'co-objetivos', t: 'Objetivos del comportamiento organizacional',
  r: 'Explicar, predecir e influir en el comportamiento: productividad, ausentismo, rotación, comportamiento cívico organizacional (CCO), satisfacción laboral y reducción de errores.',
  d: `<ul><li><b>Productividad:</b> actuar sobre la motivación y la pertenencia.</li><li><b>Ausentismo:</b> reducir sus costos.</li><li><b>Rotación:</b> abandono permanente (voluntario o no) del puesto.</li>
  <li><b>Comportamiento cívico organizacional (CCO):</b> conducta discrecional, no exigida formalmente, que ayuda al funcionamiento eficaz.</li><li><b>Satisfacción laboral:</b> actitud general hacia el trabajo.</li><li><b>Errores humanos y calidad.</b></li></ul>`,
  k: ['Explicar → predecir → influir.', 'CCO = "ir más allá" voluntariamente.'],
  q: [['U4', 7, 'Los objetivos del CO son explicar y predecir el comportamiento, así como influir en él.']],
  rel: ['co-def', 'satisfaccion', 'kpi'] });

m.c({ id: 'comp-individual', t: 'Fundamentos del comportamiento individual (Chiavenato)',
  r: 'El comportamiento humano se explica por capacidades distintas, necesidades diversas, proyección futura, percepción del entorno, reacciones emocionales y factores múltiples.',
  a: 'Idalberto Chiavenato (2009)',
  d: `<ul><li><b>Capacidades distintas:</b> innatas (no modificables) y aprendidas (mejorables).</li><li><b>Necesidades diversas:</b> se actúa para satisfacerlas.</li><li><b>Proyección futura:</b> se eligen conductas según expectativas.</li><li><b>Percepción del entorno:</b> influyen experiencias y creencias.</li><li><b>Reacciones emocionales:</b> rara vez neutrales.</li><li><b>Factores múltiples:</b> personalidad + entorno.</li></ul>
  <p>Entenderlos permite diseñar mejores estrategias de motivación, liderazgo y comunicación.</p>`,
  k: ['6 principios.'],
  q: [['U4', 8, 'Comprender estos principios permite a los administradores diseñar estrategias de motivación, liderazgo y comunicación más efectivas.']],
  rel: ['actitudes', 'motivacion', 'percepcion-aprendizaje'] });

m.c({ id: 'actitudes', t: 'Actitudes y sus componentes',
  r: 'Declaraciones evaluativas (favorables o desfavorables) sobre objetos, personas o hechos; tienen componente cognitivo, afectivo y conductual.',
  d: `<ul><li><b>Cognitivo:</b> creencias, opiniones, conocimientos.</li><li><b>Afectivo:</b> el ingrediente emocional.</li><li><b>Conductual:</b> intención de comportarse de cierta forma.</li></ul>
  <p>A los administradores les interesan tres actitudes laborales: <b>satisfacción laboral</b>, <b>participación (involucramiento) en el trabajo</b> y <b>compromiso organizacional</b>.</p>
  <p><b>Consistencia:</b> las personas buscan coherencia entre actitudes y conductas.</p>`,
  k: ['Cognitivo · Afectivo · Conductual.', '3 actitudes laborales clave.'],
  q: [['U4', 9, 'Las actitudes son declaraciones evaluativas, favorables o desfavorables, que se emiten respecto de objetos, personas o acontecimientos.']],
  rel: ['satisfaccion', 'comp-individual'] });

m.c({ id: 'satisfaccion', t: 'Satisfacción laboral, compromiso e involucramiento',
  r: 'La satisfacción es la actitud general hacia el trabajo; se relaciona con productividad, menor ausentismo y rotación, clientes leales y CCO. El compromiso es identificarse con la empresa.',
  d: `<p><b>Relaciones de la satisfacción:</b> con productividad (más eficaces), con ausentismo/rotación (menores), con clientes (más lealtad), con CCO (más cooperación voluntaria); la insatisfacción se refleja en mal comportamiento.</p>
  <ul><li><b>Compromiso organizacional:</b> identificación con la empresa y sus objetivos; reduce ausentismo y rotación.</li>
  <li><b>Percepción de respaldo organizacional:</b> creer que la empresa valora mis aportes y mi bienestar → más compromiso y lealtad.</li>
  <li><b>Involucramiento del empleado:</b> conexión con las tareas, satisfacción y entusiasmo → motivación, innovación y productividad.</li></ul>`,
  k: ['Satisfacción ↑ → productividad ↑, ausentismo y rotación ↓.'],
  q: [['U4', 10, 'La satisfacción laboral es la actitud general que una persona tiene hacia su trabajo.'], ['U4', 11, null]],
  rel: ['actitudes', 'engagement', 'clima', 'co-objetivos'] });

m.c({ id: 'percepcion-aprendizaje', t: 'Percepción y aprendizaje organizacional',
  r: 'La percepción es cómo cada persona interpreta la realidad organizando lo que recibe por los sentidos; el aprendizaje es el cambio de conducta por la experiencia, la capacitación y el feedback.',
  d: `<p><b>Percepción:</b> no todos percibimos igual; la misma crítica puede vivirse como oportunidad o como ataque. Influye en la motivación y en las relaciones.</p>
  <p><b>Aprendizaje organizacional:</b> aprender nuevas formas de trabajar o corregir errores fortalece la adaptación, la innovación y el desempeño.</p>`,
  k: ['Percepción = interpretación subjetiva.'],
  q: [['U4', 12, 'La percepción es el proceso mediante el cual las personas interpretan la realidad, organizando la información que reciben a través de los sentidos.']],
  rel: ['comp-individual', 'barreras-comunicacion'] });

m.c({ id: 'personalidad', t: 'Personalidad en las organizaciones',
  r: 'Combinación única de patrones emocionales, conductuales y de pensamiento que determinan cómo reaccionamos y nos relacionamos; se describe con rasgos medibles (MBTI, Big Five).',
  d: `<p>Explica cómo y por qué nos comportamos de cierta manera. La personalidad <b>no es estática ni universal</b>: se adapta al contexto social, cultural y organizacional.</p>`,
  k: ['Métodos: MBTI® y Big Five.'],
  q: [['U4', 13, 'La personalidad es la combinación única de patrones emocionales, conductuales y de pensamiento que determinan cómo reaccionamos y nos relacionamos con los demás.']],
  rel: ['mbti', 'big-five', 'rasgos-personalidad'] });

m.c({ id: 'mbti', t: 'Indicador Myers-Briggs (MBTI®)',
  r: 'Instrumento de 100 preguntas que ubica a la persona en cuatro dimensiones: E/I, S/N, T/F, J/P; se usa en gestión de talento y ajuste persona–puesto.',
  d: `<ul><li><b>Extroversión (E) / Introversión (I):</b> entornos sociales vs. tranquilos y reflexivos.</li><li><b>Sensoriales (S) / Intuitivos (N):</b> práctica y orden vs. visión global.</li><li><b>Reflexivos (T) / Sensibles (F):</b> lógica vs. valores y emociones.</li><li><b>Juiciosos (J) / Perceptivos (P):</b> estructura y control vs. flexibilidad.</li></ul>`,
  k: ['4 dimensiones → 16 tipos.'],
  q: [['U4', 14, 'El MBTI® es ampliamente usado en gestión de talento y ajuste persona–puesto.']],
  rel: ['personalidad', 'big-five'] });

m.c({ id: 'big-five', t: 'Modelo de los Cinco Grandes (Big Five)',
  r: 'Cinco dimensiones universales de la personalidad (Costa y McCrae): extroversión, afabilidad, escrupulosidad, estabilidad emocional y apertura a la experiencia.',
  a: 'Costa y McCrae (1987, 1992)',
  d: `<ol><li><b>Extroversión:</b> sociabilidad, asertividad, energía.</li><li><b>Afabilidad:</b> cortés, cooperativo, confiado.</li><li><b>Escrupulosidad:</b> responsable, disciplinado, cumplidor.</li><li><b>Estabilidad emocional:</b> tranquilo y seguro vs. nervioso e inseguro.</li><li><b>Apertura a la experiencia:</b> intereses, creatividad, sensibilidad intelectual.</li></ol>
  <p><b>Por culturas:</b> la <b>escrupulosidad</b> es el mejor predictor del desempeño en todo tipo de empleos (Europa y EE.UU.). EE.UU. valora también la apertura; América Latina, la afabilidad y una extraversión moderada; en Argentina, alta escrupulosidad y creciente apertura en jóvenes urbanos.</p>`,
  k: ['Mnemotecnia en inglés: OCEAN.', 'Escrupulosidad → predice desempeño.'],
  q: [['U4', 15, null], ['U4', 18, 'La escrupulosidad (responsabilidad, disciplina, orden) es el predictor más sólido del desempeño en empleos y estudios.']],
  rel: ['personalidad', 'mbti', 'rasgos-personalidad'] });

m.c({ id: 'rasgos-personalidad', t: 'Otros rasgos de personalidad relevantes en el trabajo',
  r: 'Locus de control (interno/externo), maquiavelismo, autoestima, autovigilancia, toma de riesgos, proactividad y resiliencia.',
  d: `<ul><li><b>Locus de control interno:</b> creen que dirigen su destino → más satisfacción y compromiso. <b>Externo:</b> atribuyen todo a fuerzas externas → menos motivación.</li>
  <li><b>Maquiavelismo:</b> pragmatismo, distancia emocional, el fin justifica los medios.</li><li><b>Autoestima:</b> alta = seguridad y resiliencia.</li>
  <li><b>Autovigilancia:</b> ajustar la conducta al entorno.</li><li><b>Toma de riesgos:</b> perfiles innovadores vs. estables.</li>
  <li><b>Proactividad:</b> iniciativa y persistencia.</li><li><b>Resiliencia:</b> transformar la adversidad en oportunidad.</li></ul>`,
  k: ['Locus interno vs. externo es el más preguntado.'],
  q: [['U4', 16, null], ['U4', 17, null]],
  rel: ['personalidad', 'big-five'] });

/* ---------- Grupos ---------- */
m.c({ id: 'grupos', t: 'Grupos: definición y clasificación',
  r: 'Dos o más individuos que interactúan y se unen por un objetivo común. Formales o informales; de mando, de tarea, de interés o amistosos.',
  a: 'Robbins y Coulter (2022)',
  d: `<p><b>Formales:</b> con tareas y organización definidas. <b>Informales:</b> surgen espontáneamente.</p>
  <ul><li><b>De mando:</b> responden a una jerarquía (jefe y subordinados).</li><li><b>De tarea:</b> para una tarea específica (puede coincidir o no con el de mando).</li><li><b>De interés:</b> se unen por un objetivo compartido.</li><li><b>Amistoso:</b> por afinidad personal.</li></ul>`,
  k: ['Formales: mando y tarea. Informales: interés y amistad.'],
  q: [['U4', 19, 'Un grupo es la interacción de dos o más individuos que se unen por un objetivo común (Robbins & Coulter, 2022).']],
  rel: ['tuckman', 'propiedades-grupos', 'hawthorne', 'equipos-eficaces'] });

m.c({ id: 'tuckman', t: 'Etapas del desarrollo de un grupo (Tuckman)',
  r: 'Formación, tormenta, normalización, desempeño y terminación.',
  a: 'Bruce Tuckman (1965)',
  d: `<ol><li><b>Formación:</b> incertidumbre; roles indefinidos; empieza la pertenencia.</li><li><b>Tormenta:</b> conflictos por jerarquía y roles.</li><li><b>Normalización:</b> cohesión y expectativas compartidas.</li><li><b>Desempeño:</b> grupo consolidado, energía en los objetivos.</li><li><b>Terminación:</b> cierre en grupos temporales.</li></ol>
  <p>No siempre se cumplen linealmente, pero ayudan a anticipar dificultades.</p>`,
  k: ['En inglés: forming, storming, norming, performing, adjourning.'],
  q: [['U4', 20, 'El modelo de las cinco etapas describe cómo evolucionan los grupos desde su creación hasta su disolución.']],
  rel: ['grupos', 'gersick'] });

m.c({ id: 'gersick', t: 'Modelo del equilibrio zigzagueante (Gersick)',
  r: 'Los grupos alternan largos períodos de inercia con cambios bruscos, impulsados por la conciencia del tiempo y los plazos: primera reunión, transición a mitad del ciclo y aceleración al final.',
  a: 'Connie Gersick (1988)',
  d: `<ul><li><b>Primera reunión:</b> se fija dirección y estructura; luego inercia.</li><li><b>Transición:</b> a mitad del plazo, cambio radical de forma de trabajo; nueva inercia.</li><li><b>Terminación:</b> cerca del plazo, aceleración; mayor rendimiento.</li></ul>
  <p>Explica por qué los equipos trabajan de forma cíclica y no lineal (¡como un grupo de TP antes de la entrega!).</p>`,
  k: ['Inercia → transición a mitad → aceleración final.'],
  q: [['U4', 21, 'Este modelo describe a los grupos como entidades que atraviesan largos períodos de inercia, interrumpidos por cambios bruscos que redefinen su rumbo.']],
  rel: ['tuckman'] });

m.c({ id: 'decisiones-grupo', t: 'Decisiones en grupo',
  r: 'Aportan más ideas, diversidad y aceptación, pero son más lentas, pueden generar conflictos y tender a la conformidad; herramienta: brainstorming.',
  d: `<table><tr><th>Ventajas</th><th>Desventajas</th></tr><tr><td>Más ideas; diversidad de perspectivas; mejor aceptación</td><td>Más lentas; conflictos; conformidad (pérdida de mirada crítica)</td></tr></table>
  <p><b>Brainstorming:</b> cada uno propone sin críticas iniciales; luego se eligen las más viables.</p>`,
  k: ['Conformidad = riesgo típico.'],
  q: [['U4', 22, 'Sin embargo, también presentan desventajas: suelen ser más lentas, pueden generar conflictos internos y, a veces, el grupo tiende a la “conformidad”']],
  rel: ['decisiones-colaborativas', 'grupos'] });

m.c({ id: 'propiedades-grupos', t: 'Propiedades de los grupos',
  r: 'Roles (identidad, percepción, expectativas, conflicto de roles), normas, estatus, tamaño y cohesión.',
  d: `<ul><li><b>Roles:</b> cada uno ocupa varios (padre, compañero, jefe). <b>Identidad y percepción del rol</b>; <b>expectativas y conflicto de roles</b> (el trabajo interfiere con la familia).</li>
  <li><b>Normas:</b> explícitas o implícitas, guían el comportamiento.</li><li><b>Estatus:</b> poder o prestigio.</li>
  <li><b>Tamaño:</b> pequeños = cohesión y rapidez; grandes = diversidad pero más coordinación.</li><li><b>Cohesión:</b> atracción que mantiene unido al grupo.</li></ul>`,
  k: ['Las normas grupales pesan (Hawthorne).'],
  q: [['U4', 23, 'En los grupos surgen propiedades que de alguna manera cambian el comportamiento de sus miembros']],
  rel: ['grupos', 'hawthorne'] });

m.c({ id: 'equipos-eficaces', t: 'Equipos de trabajo eficaces',
  r: 'Objetivos claros, habilidades relevantes, confianza mutua, compromiso, buena comunicación, habilidades de negociación, liderazgo apropiado y apoyo interno y externo.',
  d: `<ol><li><b>Objetivos claros.</b></li><li><b>Habilidades relevantes</b> (técnicas e interpersonales).</li><li><b>Confianza mutua.</b></li><li><b>Unidad de compromiso.</b></li><li><b>Buena comunicación</b> (verbal y no verbal).</li><li><b>Habilidades de negociación</b> (ajustar roles).</li><li><b>Liderazgo apropiado:</b> asesor y facilitador, no controlador.</li><li><b>Apoyo interno y externo:</b> infraestructura, capacitación, medición del desempeño, incentivos, RRHH solidario.</li></ol>`,
  k: ['8 características.'],
  q: [['U4', 24, 'Liderazgo apropiado: actuar como asesores y facilitadores, contribuyen a guiar y respaldar el equipo, pero no lo controlan.']],
  rel: ['grupos', 'estructura-equipos', 'liderazgo-def'] });

/* ---------- Motivación ---------- */
m.c({ id: 'motivacion', t: 'Motivación: concepto y modelo básico',
  r: 'Proceso que inicia, dirige y mantiene la conducta hacia un objetivo; surge de la tensión que genera una necesidad y busca el equilibrio al satisfacerla.',
  a: 'Robbins y Judge (2017)',
  d: `<p>Los motivos pueden ser externos (ambiente) o internos (mentales y emocionales); varían entre personas y en el tiempo, pero el principio es el mismo: equilibrar la <b>tensión</b> de una necesidad con la acción que la satisface.</p>
  <p><b>Modelo básico:</b> estímulo (causa) → necesidad/deseo → tensión/incomodidad → conducta → objetivo.</p>`,
  k: ['Inicia · dirige · mantiene.', 'Alinear objetivos individuales con los organizacionales.'],
  q: [['U4', 25, 'La motivación se define como el proceso que inicia, dirige y mantiene la conducta hacia un objetivo (Robbins & Judge, 2017).'], ['U4', 26, null]],
  rel: ['ciclo-motivacional', 'maslow', 'herzberg', 'teoria-xy'] });

m.c({ id: 'ciclo-motivacional', t: 'Ciclo motivacional: satisfacción, frustración y compensación',
  r: 'Una necesidad rompe el equilibrio y genera tensión; la acción la satisface y vuelve el equilibrio. Si hay una barrera aparece la frustración (o vías indirectas) o la compensación (otra necesidad sustituta).',
  a: 'Chiavenato (2020) · McClelland (1961)',
  d: `<p><b>Etapas:</b> equilibrio interno → estímulo o incentivo → necesidad → tensión → acción → satisfacción (vuelve el equilibrio).</p>
  <p><b>Si la necesidad no se satisface:</b></p><ul>
  <li><b>Frustración:</b> la tensión persiste; bloqueo emocional o conductual.</li>
  <li><b>Vías indirectas:</b> psicológicas (agresividad, apatía, evasión) o fisiológicas (insomnio, problemas cardíacos o digestivos).</li>
  <li><b>Compensación:</b> sustituir por otra necesidad alcanzable (un aumento de sueldo en lugar de un ascenso).</li></ul>`,
  k: ['Barrera → frustración o compensación.', 'Explica por qué la motivación es dinámica.'],
  q: [['U4', 27, 'En otros casos, surge la compensación, donde una necesidad insatisfecha se sustituye por otra alcanzable, como obtener un aumento salarial en lugar de un ascenso.'], ['U4', 29, null]],
  rel: ['motivacion', 'maslow'] });

m.c({ id: 'maslow', t: 'Pirámide de Maslow (jerarquía de necesidades)',
  r: 'Las necesidades se ordenan en una pirámide: fisiológicas, seguridad, sociales, estima y autorrealización; al satisfacer las básicas emergen las superiores, y solo las insatisfechas motivan.',
  a: 'Abraham Maslow (1943, 1954)',
  d: `<ol><li><b>Fisiológicas:</b> subsistencia (alimento, vivienda, vestimenta, descanso).</li><li><b>Seguridad:</b> protección ante peligros; conservar propiedad y empleo.</li><li><b>Sociales:</b> relacionarse, pertenecer (familia, amigos, grupos).</li><li><b>Estima:</b> reconocimiento, respeto, estatus, prestigio.</li><li><b>Autorrealización:</b> desarrollar al máximo el potencial (autonomía, autocontrol).</li></ol>
  <p>Fisiológicas y seguridad = <b>primarias</b>; sociales, estima y autorrealización = <b>secundarias</b>.</p>
  <p><b>Funcionamiento:</b> solo las necesidades <b>no satisfechas</b> influyen; las fisiológicas son innatas; evolución gradual; no todos llegan a la autorrealización; las básicas requieren satisfacción rápida.</p>
  <p><b>Críticas:</b> no reconoce la diversidad individual; el orden puede alterarse; poco práctica para diseñar incentivos.</p>`,
  e: 'TP4: Agostina, con resultados extraordinarios, no asciende → <b>estima</b>. Jorge, sociable, casi no ve a sus compañeros → <b>sociales</b>. Pedro, cuyo contrato vence en un mes → <b>seguridad</b>.',
  k: ['Pregunta 42 de la guía.', 'Orden: Fisiológicas → Seguridad → Sociales → Estima → Autorrealización.', 'Enfoque hacia el interior de la persona.'],
  q: [['U4', 31, 'A medida de que el hombre satisface sus necesidades básicas otras más elevadas ocupan su comportamiento.'], ['U4', 32, null], ['U4', 34, null], ['U4', 35, null]],
  rel: ['herzberg', 'maslow-herzberg', 'motivacion', 'ciclo-motivacional'] });

m.c({ id: 'herzberg', t: 'Teoría de los dos factores de Herzberg',
  r: 'Satisfacción e insatisfacción son dos continuos separados: los factores higiénicos (contexto: salario, condiciones, relaciones) previenen la insatisfacción pero no motivan; los motivacionales (contenido: logro, reconocimiento, responsabilidad) generan satisfacción.',
  a: 'Frederick Herzberg (1959)',
  d: `<p>A diferencia de Maslow (enfoque hacia el <b>interior</b> de la persona), Herzberg se basa en el <b>ambiente externo y el trabajo</b> (enfoque hacia el exterior).</p>
  <table><tr><th>Factores higiénicos (extrínsecos)</th><th>Factores motivacionales (intrínsecos)</th></tr>
  <tr><td>Contexto del trabajo</td><td>Contenido del puesto</td></tr>
  <tr><td>Condiciones físicas y ambientales, salario, beneficios sociales, políticas de la empresa, clima, supervisión, seguridad en el puesto, relaciones con colegas</td><td>Delegación de responsabilidad, libertad para hacer el trabajo, ascensos, enriquecimiento del puesto, logro, reconocimiento</td></tr>
  <tr><td>Van de <b>máxima insatisfacción</b> a <b>ninguna insatisfacción</b></td><td>Van de <b>ninguna satisfacción</b> a <b>máxima satisfacción</b></td></tr></table>
  <p>Conclusión: la satisfacción depende del <b>contenido</b> del trabajo; la insatisfacción, del <b>ambiente</b>. En América Latina la seguridad laboral y el reconocimiento social siguen pesando mucho.</p>`,
  e: 'TP4: sueldo con bonos → higiénico. Tareas desafiantes → motivacional. Ser reconocido (empleado del mes) → motivacional. Relaciones con compañeros → higiénico. Buena iluminación y ambiente → higiénico. Trabajo estable con normas claras → higiénico. Desarrollo de carrera → motivacional.',
  k: ['Pregunta 43 de la guía.', 'Lo contrario de "satisfecho" no es "insatisfecho" sino "no satisfecho".', 'El sueldo es <b>higiénico</b> (trampa clásica).'],
  q: [['U4', 38, 'Su función es prevenir la insatisfacción, pero no generan motivación duradera.'], ['U4', 36, null], ['U4', 37, null], ['U4', 40, null]],
  rel: ['maslow', 'maslow-herzberg', 'teoria-xy', 'motivacion'] });

m.c({ id: 'maslow-herzberg', t: 'Comparación Maslow – Herzberg',
  r: 'Las necesidades inferiores de Maslow (fisiológicas, seguridad, sociales) se corresponden con los factores higiénicos; las superiores (estima, autorrealización) con los motivacionales.',
  d: `<table><tr><th>Maslow</th><th>Herzberg</th><th>Ejemplos</th></tr>
  <tr><td>Autorrealización</td><td rowspan="2"><b>Motivacionales</b></td><td>El trabajo en sí, responsabilidad, progreso, crecimiento</td></tr>
  <tr><td>Estima</td><td>Realización, reconocimiento, estatus</td></tr>
  <tr><td>Sociales</td><td rowspan="3"><b>Higiénicos</b></td><td>Relaciones interpersonales, supervisión, colegas</td></tr>
  <tr><td>Seguridad</td><td>Políticas administrativas y empresariales</td></tr>
  <tr><td>Fisiológicas</td><td>Condiciones físicas, salario, vida personal</td></tr></table>
  <p>Coinciden en que, con un nivel de vida elevado, las necesidades básicas pierden poder motivador y predominan las de desarrollo personal.</p>`,
  k: ['Estatus está en el límite (estima → motivacional según el gráfico).'],
  q: [['U4', 39, null], ['U4', 40, 'Coincide con Maslow (1943) en que, cuando se alcanza un nivel de vida elevado, las necesidades básicas pierden efecto como motivadores']],
  rel: ['maslow', 'herzberg'] });

m.c({ id: 'teoria-xy', t: 'Teoría X y Teoría Y (McGregor)',
  r: 'Dos visiones opuestas de los directivos sobre sus empleados: X (evitan el trabajo, necesitan control y castigos) e Y (el trabajo es natural, buscan responsabilidad y se autodirigen).',
  a: 'Douglas McGregor (1957)',
  d: `<table><tr><th>Teoría X</th><th>Teoría Y</th></tr>
  <tr><td>Les desagrada el trabajo y lo evitan</td><td>El trabajo es algo natural</td></tr>
  <tr><td>Perezosos: hay que obligarlos</td><td>Creativos, capaces de buenas decisiones</td></tr>
  <tr><td>Poca ambición, prefieren seguridad</td><td>Imaginación e ingenio para resolver problemas</td></tr>
  <tr><td>Evitan responsabilidades</td><td>Buscan responsabilidad; autocontrol y autodirección</td></tr>
  <tr><td><b>Líder autoritario</b>: decide sin consultar, controla, presiona, disciplina, no acepta críticas</td><td><b>Líder democrático</b>: decide por consenso, fomenta creatividad, enseña, da el ejemplo, reconoce, ayuda a crecer, valora el equipo</td></tr></table>
  <p>Las decisiones directivas dependen de la concepción que el líder tenga de la naturaleza humana.</p>`,
  k: ['Pregunta 44 de la guía.', 'X ↔ autocrático; Y ↔ democrático/participativo.', 'Es una teoría sobre los <b>supuestos del jefe</b>, no sobre cómo son realmente los empleados.'],
  q: [['U4', 41, 'McGregor subraya que las decisiones directivas dependen de la concepción que los líderes tengan sobre la naturaleza humana de sus subordinados.'], ['U4', 42, null], ['U4', 43, null]],
  rel: ['estilos-liderazgo', 'herzberg', 'empowerment'] });

/* ---------- Comunicación ---------- */
m.c({ id: 'comunicacion', t: 'Comunicación: concepto y funciones',
  r: 'Proceso de transferencia y comprensión de significados; sus funciones son control, motivación, expresión emocional e información.',
  d: `<p>Si no se transmite información no hay comunicación; y debe haber <b>comprensión</b> (no confundir comprensión con aceptación: puedo entender y no estar de acuerdo). Puede ser interpersonal u organizacional.</p>
  <ul><li><b>Control:</b> del comportamiento de los empleados.</li><li><b>Motivación:</b> aclarar qué hacer, cómo lo están haciendo y cómo mejorar.</li><li><b>Expresión emocional:</b> compartir frustraciones y satisfacciones.</li><li><b>Información:</b> guiar a individuos y grupos en sus tareas.</li></ul>`,
  k: ['Comprensión ≠ aceptación.', '4 funciones: control, motivación, expresión emocional, información.'],
  q: [['U4', 44, 'Es el proceso de transferencia y compresión de significados'], ['U4', 45, null]],
  rel: ['proceso-comunicacion', 'com-organizacional'] });

m.c({ id: 'proceso-comunicacion', t: 'Proceso de comunicación y elección del canal',
  r: 'Requiere emisor, receptor, código, mensaje, canal, retroalimentación y ausencia de ruido; el canal se elige por rapidez de feedback, complejidad, difusión, confidencialidad, costo, formalidad y calidez.',
  d: `<p><b>Elementos:</b> emisor → codifica → mensaje → canal → decodifica → receptor → <b>retroalimentación</b>; todo afectado por el <b>ruido</b>.</p>
  <p><b>Criterios para elegir el canal:</b> rapidez de la retroalimentación, capacidad para mensajes complejos, potencial de difusión, confidencialidad, facilidad de codificar/decodificar, tiempo y espacio, costo, formalidad, calidez interpersonal.</p>`,
  e: 'TP4: involucrar a agentes de atención en problemas frecuentes → reunión/taller. Demostrar un producto → presentación cara a cara o video. Invitar a VIPs → invitación formal escrita/personal. Cargo en cuenta del cliente → email/notificación escrita. Convocar a jefes a una reunión → mail o mensaje interno.',
  k: ['El ruido distorsiona; el feedback confirma la comprensión.'],
  q: [['U4', 47, 'El proceso de comunicación requiere emisor, receptor, código, mensaje, canal, retroalimentación y ausencia de interferencias o “ruido”.']],
  rel: ['comunicacion', 'barreras-comunicacion'] });

m.c({ id: 'barreras-comunicacion', t: 'Barreras de la comunicación y cómo superarlas',
  r: 'Sobrecarga de información, actitudes defensivas, lenguaje técnico, diferencias culturales, emociones y contradicciones no verbales; se superan con retroalimentación, lenguaje simple, escucha activa y control emocional.',
  d: `<p><b>Barreras:</b> sobrecarga de información, actitud defensiva, jerga técnica, diferencias culturales, emociones; la comunicación no verbal puede contradecir lo dicho.</p>
  <p><b>Superación:</b> retroalimentación efectiva, simplificar el lenguaje, escucha activa, coherencia verbal–no verbal, controlar las emociones.</p>`,
  k: ['Escucha activa + feedback.'],
  q: [['U4', 48, 'Para superarlas, es clave aplicar retroalimentación efectiva, simplificar el lenguaje, practicar la escucha activa y asegurar que la codificación no verbal coincida con el mensaje verbal.']],
  rel: ['proceso-comunicacion', 'percepcion-aprendizaje'] });

m.c({ id: 'com-organizacional', t: 'Comunicación organizacional: formal/informal y flujos',
  r: 'Comunicación de la empresa hacia adentro y afuera. Puede ser formal o informal y fluir en dirección descendente, ascendente, lateral o transversal (diagonal).',
  d: `<p><b>Formal:</b> según los esquemas prescriptos (empleado informa un problema al gerente). <b>Informal:</b> no definida por la jerarquía; satisface la necesidad social y crea canales alternativos (charla de pasillo).</p>
  <ul><li><b>Descendente:</b> del gerente a los empleados: informar, dirigir, coordinar, evaluar.</li>
  <li><b>Ascendente:</b> de los empleados a los gerentes (cómo se sienten, problemas, sugerencias).</li>
  <li><b>Lateral (horizontal):</b> entre empleados del mismo nivel.</li>
  <li><b>Transversal (diagonal):</b> entre distintas áreas <b>y</b> niveles; rápida y eficaz.</li></ul>
  <p><b>Interna vs. externa:</b> la interna construye coordinación y cultura; la externa, imagen y relación con clientes. Ambas son necesarias.</p>`,
  e: 'TP4 (maquinaria hidráulica): circular de RRHH en el tablón → descendente. Entrevista del jefe de comunicación en TV → externa. Jefe de administración pide permiso a la directora → ascendente. Vendedora visita a un cliente → externa. Jefe de almacén informa al resto de jefes de sección → lateral.',
  k: ['Descendente · Ascendente · Lateral · Transversal.'],
  q: [['U4', 49, 'La comunicación informal, en cambio, es aquella comunicación que no está definida por la jerarquía estructural de la empresa.'], ['U4', 50, null], ['U4', 51, null]],
  rel: ['comunicacion', 'redes-comunicacion', 'org-formal-informal', 'canales-control'] });

m.c({ id: 'redes-comunicacion', t: 'Redes de comunicación y diseño del lugar de trabajo',
  r: 'Redes formales en cadena (sigue la jerarquía), en rueda (centrada en un líder) y de todos los canales; los rumores son la red informal. El diseño del espacio también influye.',
  d: `<ul><li><b>Cadena:</b> sigue la cadena de mando.</li><li><b>Rueda:</b> todo pasa por un líder fuerte.</li><li><b>Todos los canales:</b> todos se comunican con todos.</li><li><b>Rumores (informal):</b> útiles para detectar preocupaciones y difundir mensajes clave.</li></ul>
  <p>Los espacios abiertos favorecen visibilidad, colaboración y aprendizaje.</p>`,
  k: ['Cadena · Rueda · Todos los canales · Rumores.'],
  q: [['U4', 52, 'Entre las primeras, se destacan la red en cadena, que sigue la jerarquía de mando; la red en rueda, centrada en un líder fuerte; y la red de todos los canales']],
  rel: ['com-organizacional'] });

m.c({ id: 'com-digital', t: 'Comunicación digital',
  r: 'Mensajería instantánea (rápida y barata, pero con exceso de mensajes, informalidad e información dispersa) y plataformas colaborativas (trazabilidad, documentos, coordinación transversal); conviene combinarlas.',
  d: `<table><tr><th></th><th>WhatsApp / mensajería</th><th>Plataforma colaborativa</th></tr>
  <tr><td>Ventajas</td><td>Rapidez, coordinación inmediata, bajo costo</td><td>Registro de entregas, documentos compartidos, tareas en tiempo real, trazabilidad, transparencia</td></tr>
  <tr><td>Limitaciones</td><td>Exceso de mensajes, poca formalidad, información dispersa</td><td>Requiere adopción y capacitación</td></tr></table>
  <p>Desafío: WhatsApp para lo rápido; plataforma para organizar y sistematizar.</p>`,
  e: 'TP4: cooperativa agrícola de Misiones con grupos de WhatsApp para la cosecha y plataforma online para registrar entregas.',
  k: ['La plataforma mejora la comunicación <b>transversal</b> entre áreas.'],
  q: [['U4', 53, 'El desafío está en combinar ambos recursos: usar WhatsApp para comunicaciones rápidas y la plataforma digital para organizar']],
  rel: ['com-organizacional', 'trabajo-remoto'] });

/* ---------- Liderazgo ---------- */
m.c({ id: 'liderazgo-def', t: 'Liderazgo: concepto',
  r: 'Capacidad de influir en un grupo para que se logren las metas (Robbins); proceso de influir para que la gente se empeñe voluntariamente en los objetivos (Kotter).',
  a: 'John Kotter · Keith Davis · John Maxwell · Stephen Robbins · Sheryl Sandberg',
  d: `<ul><li><b>Kotter:</b> influir para que la gente se empeñe voluntariamente en los objetivos del grupo.</li><li><b>Davis:</b> convencer a otros de trabajar con entusiasmo.</li><li><b>Maxwell:</b> lograr que los equipos rindan por encima de lo normal.</li><li><b>Robbins:</b> capacidad de influir en un grupo para lograr metas.</li></ul>
  <p><b>Gerente vs. líder (RAE):</b> el gerente lleva la gestión administrativa; el líder es a quien el grupo sigue reconociéndolo como orientador (puede no tener cargo formal).</p>`,
  k: ['Pregunta 45 de la guía: liderazgo, estilos y habilidades interpersonales.', 'Clave: <b>influencia</b>, no solo autoridad formal.'],
  q: [['U4', 56, '“capacidad de influir en un grupo para que se logren las metas”'], ['U4', 54, 'El liderazgo consiste en hacer que los demás sean mejores como resultado de tu presencia y asegurarte de que el impacte dure en tu ausencia'], ['U4', 55, null]],
  rel: ['estilos-liderazgo', 'proceso-adm', 'soft-skills'] });

m.c({ id: 'estilos-liderazgo', t: 'Estilos de liderazgo de Kurt Lewin: autocrático, democrático y liberal',
  r: 'Autocrático (decide sin consultar), democrático (decide considerando las sugerencias del equipo) y liberal o laissez-faire (delega las decisiones al equipo).',
  a: 'Kurt Lewin (década de 1930)',
  d: `<p>Los estilos de liderazgo son los métodos con que el líder guía al equipo: cómo organiza el trabajo, supervisa, se relaciona y cuánta autonomía da. Debe elegirse el compatible con los objetivos.</p>
  <table><tr><th>Estilo</th><th>Cómo decide</th><th>Cuándo sirve</th><th>Riesgos</th></tr>
  <tr><td><b>Autocrático</b></td><td>Define objetivos, métodos y plazos sin consultar</td><td>Decisiones rápidas donde la opinión del equipo no es esencial</td><td>Rígido; malo para el clima y la innovación</td></tr>
  <tr><td><b>Democrático</b></td><td>Decide, pero evalúa en común las sugerencias; todos participan</td><td>Más creatividad y satisfacción</td><td>Lento si hace falta rapidez; requiere soft skills</td></tr>
  <tr><td><b>Liberal</b> (laissez-faire)</td><td>Delega la decisión; el equipo se responsabiliza</td><td>Equipos expertos, motivados y de alto desempeño</td><td>Sin confianza ni experiencia, falta dirección</td></tr></table>`,
  e: 'TP4: "Toma las decisiones y no pide retroalimentación" → autocrático. "Busca permanentemente el apoyo de los colaboradores" → democrático. "Implementa sistemas de acción-recompensa" → transaccional. "Fomenta respeto y autoridad" → burocrático. "Genera compromiso para que se involucren y tomen responsabilidades" → transformacional. "Mantiene claro su enfoque y resuelve con ingenio" → visionario.',
  k: ['Lewin: autocrático · democrático · liberal.', 'Teoría X → autocrático; Teoría Y → democrático.'],
  q: [['U4', 58, 'El psicólogo Kurt Lewin propuso tres tipos de liderazgo: autocrático, liberal y democrático.'], ['U4', 59, null]],
  rel: ['teoria-xy', 'liderazgo-burocratico', 'liderazgo-transaccional', 'liderazgo-transformacional', 'liderazgo-agil'] });

m.c({ id: 'liderazgo-burocratico', t: 'Liderazgo burocrático',
  r: 'Basado en el modelo de Weber: normas estrictas, jerarquía bien definida, especialización y ascensos según el cumplimiento de las reglas; los roles y objetivos son claros.',
  a: 'Max Weber',
  d: `<ul><li>Jerarquía de autoridad bien definida.</li><li>Estricta especialización de tareas.</li><li>Contratación, despido y ascenso según experiencia, desempeño y cumplimiento de normas.</li><li>Quien sigue las normas tiene carrera de largo plazo.</li><li>Cuenta el desempeño de la organización, no las contribuciones individuales.</li></ul>
  <p><b>Bueno porque:</b> roles y objetivos claros, todo ordenado.</p>`,
  k: ['Fomenta respeto a la autoridad y las normas.'],
  q: [['U4', 61, 'El modelo propuesto por Max Weber, se basa en la idea de que deben haber normas estrictas que los empleados deben seguir.']],
  rel: ['weber', 'estilos-liderazgo'] });

m.c({ id: 'liderazgo-transaccional', t: 'Liderazgo transaccional',
  r: 'Se basa en recompensas y castigos como mecanismo de motivación y control (Burns, 1978); asegura orden y cumplimiento en contextos estables, pero limita la innovación.',
  a: 'James MacGregor Burns (1978)',
  d: `<p>Centrado en la estructura formal, la supervisión estricta y objetivos bien definidos. <b>Fortaleza:</b> orden, eficiencia y cumplimiento de metas. <b>Limitaciones:</b> restringe la innovación, depende de la obediencia, puede generar clima tenso; no desarrolla capacidades ni favorece la adaptación.</p>`,
  k: ['"Transacción": te doy X si hacés Y.'],
  q: [['U4', 62, 'El liderazgo transaccional se basa en un sistema de recompensas y castigos como mecanismo de motivación y control.']],
  rel: ['liderazgo-transformacional', 'estilos-liderazgo'] });

m.c({ id: 'liderazgo-transformacional', t: 'Liderazgo transformacional y visionario',
  r: 'El transformacional inspira y motiva a superar expectativas, con creatividad y compromiso con una visión compartida (Bass); el visionario crea y comunica una visión clara y motivadora del futuro (Nanus).',
  a: 'Bernard Bass (1990) · Burt Nanus (1992)',
  d: `<p><b>Transformacional:</b> genera confianza, estimula intelectualmente, brinda apoyo individualizado y alinea valores personales con los organizacionales.</p>
  <p><b>Visionario:</b> transmite optimismo, sentido de propósito y abre nuevas posibilidades estratégicas.</p>
  <p>Ambos promueven la transformación organizacional en entornos dinámicos.</p>`,
  k: ['Transaccional = intercambio; transformacional = inspiración.'],
  q: [['U4', 63, 'El liderazgo transformacional se centra en inspirar y motivar a los colaboradores a superar expectativas']],
  rel: ['liderazgo-transaccional', 'estilos-liderazgo', 'engagement'] });

m.c({ id: 'soft-skills', t: 'Habilidades blandas (soft skills)',
  r: 'Habilidades interpersonales: comunicación y escucha activa, liderazgo, planificación y gestión del tiempo, flexibilidad, orientación a resultados y negociación.',
  d: `<p>El material las muestra como clave del liderazgo actual (también el emocional y las neurociencias): <b>comunicación y escucha activa, liderazgo, planificación y gestión del tiempo, flexibilidad, orientación a resultados, negociación</b>.</p>
  <p>Rol en la gestión actual: el líder ya no manda sino que facilita; sin habilidades interpersonales no hay equipos comprometidos.</p>`,
  k: ['Parte de la pregunta 45 de la guía.', 'Relacionar con habilidades humanas de Katz.'],
  q: [['U4', 60, null]],
  rel: ['habilidades-katz', 'liderazgo-def', 'competencias-adm'] });

m.c({ id: 'empowerment', t: 'Empowerment',
  r: 'Estrategia que otorga autonomía y autoridad a los empleados para decidir dentro de su ámbito, reduciendo la dependencia jerárquica y agilizando procesos.',
  d: `<p><b>Claves:</b> capacitación, acceso a herramientas (TIC), políticas que respalden la autonomía y confianza explícita del liderazgo.</p>
  <p><b>Objetivo:</b> acelerar respuestas, destrabar cuellos de botella, potenciar la responsabilidad.</p>
  <p><b>Beneficios:</b> para la persona (habilidades, autoeficacia, sentido); para la organización (productividad, clima, vínculo líder-equipo, resolución rápida). El liderazgo pasa de controlar a facilitar.</p>`,
  e: 'Pyme de software de Posadas que autoriza a sus programadores a resolver tickets sin pasar por el jefe.',
  k: ['Poder de decidir.', 'Relacionado con descentralización y Teoría Y.'],
  q: [['U4', 66, 'El empowerment es una estrategia que otorga autonomía y autoridad a los empleados para decidir dentro de su ámbito'], ['U4', 67, null]],
  rel: ['engagement', 'centralizacion', 'teoria-xy', 'estructura-horizontal'] });

m.c({ id: 'engagement', t: 'Engagement (compromiso laboral) y su diferencia con el empowerment',
  r: 'Nivel de compromiso, energía y dedicación hacia el rol y la organización (Kahn, 1990), con tres componentes: vigor, dedicación y absorción. El empowerment da poder; el engagement da la actitud que convierte ese poder en iniciativa.',
  a: 'William Kahn (1990)',
  d: `<ul><li><b>Vigor:</b> alta energía y resiliencia.</li><li><b>Dedicación:</b> entusiasmo, orgullo.</li><li><b>Absorción:</b> concentración y disfrute.</li></ul>
  <p><b>Impacto:</b> más creatividad, menos rotación, orientación a resultados.</p>
  <table><tr><th>Empowerment</th><th>Engagement</th></tr><tr><td>Autonomía para resolver tareas; foco en herramientas, decisiones y procesos</td><td>Compromiso emocional y cognitivo; dedicación y entusiasmo</td></tr></table>
  <p>Sin engagement, la autonomía se limita a lo rutinario.</p>`,
  e: 'Los mismos programadores de Posadas, además de autonomía, sienten orgullo, proponen mejoras y nuevos productos → engagement.',
  k: ['Vigor · Dedicación · Absorción.', 'Empowerment habilita; engagement impulsa.'],
  q: [['U4', 70, 'el empowerment habilita la acción autónoma, pero si no existe engagement, esa autonomía se limita a resolver lo rutinario.'], ['U4', 69, null], ['U4', 71, null]],
  rel: ['empowerment', 'satisfaccion', 'liderazgo-transformacional'] });

/* ---------- Cultura y clima ---------- */
m.c({ id: 'cultura-org', t: 'Cultura organizacional y sus niveles (Schein)',
  r: 'Conjunto de valores, creencias y normas que orientan la conducta de los miembros; tiene tres niveles: artefactos, valores y supuestos básicos.',
  a: 'Edgar Schein (1985)',
  d: `<ul><li><b>Artefactos:</b> símbolos visibles (uniformes, rituales, jergas).</li><li><b>Valores:</b> principios compartidos ("el cliente primero").</li><li><b>Supuestos básicos:</b> creencias profundas, a veces inconscientes ("somos una familia").</li></ul>
  <p>La cultura moldea la forma de trabajar, define la identidad y lo que se considera correcto. Para Mintzberg es la <b>ideología</b>; para Kast y Rosenzweig, el subsistema de objetivos y valores.</p>`,
  k: ['Del más visible al más profundo: artefactos → valores → supuestos.'],
  q: [['U4', 73, 'conjunto de valores, creencias y normas que orientan la conducta de los miembros de una organización (Schein, 1985)']],
  rel: ['tipos-cultura', 'formacion-cultura', 'clima', 'cultura-empresarial', 'kast-rosenzweig'] });

m.c({ id: 'tipos-cultura', t: 'Tipos de cultura: orientada a personas, al poder y a las normas',
  r: 'Orientada a personas (motivación y realización), al poder (competitividad y control) y a las normas (estabilidad y cumplimiento).',
  d: `<ul><li><b>A personas:</b> cooperativa yerbatera que fomenta participación y bienestar de los socios.</li><li><b>Al poder:</b> multinacional que concentra decisiones en la casa matriz.</li><li><b>A normas:</b> banco nacional regido por protocolos y manuales.</li></ul>`,
  k: ['Personas · Poder · Normas.'],
  q: [['U4', 74, null]],
  rel: ['cultura-org'] });

m.c({ id: 'formacion-cultura', t: 'Cómo se forma la cultura organizacional',
  r: 'Por los fundadores (valores iniciales), la socialización de los empleados, la presión del ambiente externo y las prácticas de RRHH (selección, capacitación, incentivos, evaluación).',
  d: `<ol><li><b>Fundadores:</b> valores, estilo de liderazgo y filosofía.</li><li><b>Socialización:</b> los nuevos aprenden reglas y rutinas.</li><li><b>Ambiente externo:</b> clientes, competidores y sector imponen prioridades.</li><li><b>Prácticas de RRHH:</b> refuerzan los comportamientos esperados.</li></ol>`,
  k: ['4 fuentes.'],
  q: [['U4', 75, 'En primer lugar, los fundadores imprimen sus valores iniciales, estilo de liderazgo y filosofía de trabajo']],
  rel: ['cultura-org'] });

m.c({ id: 'cultura-actual', t: 'Dimensiones actuales de la cultura: digital, diversidad, inclusión, sostenibilidad y ODS',
  r: 'La cultura hoy incorpora lo digital (tecnología e innovación), la diversidad e inclusión, la sostenibilidad y la alineación con los ODS.',
  d: `<ul><li><b>Cultura digital:</b> tecnología e innovación en el trabajo diario.</li><li><b>Diversidad:</b> valorar diferencias de edad, género, origen, pensamiento. <b>Inclusión:</b> integrar a todos en igualdad.</li><li><b>Sostenibilidad:</b> prácticas responsables con el ambiente y la sociedad.</li><li><b>ODS:</b> marco para alinear prácticas con metas globales.</li></ul>`,
  k: ['Diversidad (reconocer) ≠ inclusión (integrar).'],
  q: [['U4', 76, 'La diversidad reconoce y valora las diferencias de edad, género, origen o pensamiento, mientras que la inclusión busca integrar a todos en igualdad de condiciones.']],
  rel: ['ods', 'transformacion-digital', 'cultura-org'] });

m.c({ id: 'clima', t: 'Clima organizacional: concepto, variables y medición',
  r: 'Ambiente humano y físico donde se desarrolla el trabajo; intangible pero con impacto directo en satisfacción y productividad. Se mide con encuestas, entrevistas, grupos focales e indicadores de RRHH.',
  a: 'Robbins y Coulter (2022)',
  d: `<p><b>Variables:</b> liderazgo, condiciones físicas, reconocimiento, remuneraciones, igualdad, independencia, relaciones, organización, implicación y madurez.</p>
  <p><b>Medición:</b> encuestas de clima (escala Likert), entrevistas, grupos focales, indicadores de RRHH (ausentismo, rotación, incidentes). <b>Proceso:</b> 1) línea de base; 2) planes de mejora por área; 3) seguimiento trimestral; 4) nueva medición anual.</p>
  <p><b>Efectos:</b> clima positivo → innovación, cooperación, compromiso, mejor experiencia del cliente; negativo → más rotación, conflictos, errores y menos confianza.</p>
  <p><b>Cultura vs. clima:</b> la cultura es lo profundo y estable (valores); el clima es la percepción del ambiente en un momento (más cambiante).</p>`,
  k: ['Cultura = lo que somos; clima = cómo se vive hoy.', 'Pregunta 24 del repaso de U4.'],
  q: [['U4', 77, 'El clima organizacional es el ambiente humano y físico donde se desarrolla el trabajo: intangible, pero con impacto directo en satisfacción y productividad'], ['U4', 78, null], ['U4', 79, null]],
  rel: ['cultura-org', 'satisfaccion', 'kpi'] });
})();
