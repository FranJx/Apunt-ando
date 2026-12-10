/* UNIDAD 3 — La estructura organizacional */
(function () {
const m = MATERIA('payo');

m.unidad({
  id: 'u3', n: 3, t: 'La estructura organizacional',
  sub: 'La segunda función del proceso administrativo: cómo se divide, agrupa y coordina el trabajo; estructuras tradicionales y contemporáneas, el modelo de Mintzberg, nuevas formas de coordinación y su representación (organigramas, manuales y cursogramas).',
  fuentes: ['U3', 'TP3'],
  intro: '<p>Organizar es dotar a la empresa de los elementos para funcionar. A medida que crece, necesita una <b>estructura</b>: un sistema de roles y responsabilidades que se diseña decidiendo sobre <b>seis elementos</b> (especialización, departamentalización, cadena de mando, tramo de control, centralización y formalización). Según esas decisiones resultan estructuras <b>mecanicistas</b> (rígidas) u <b>orgánicas</b> (flexibles). Después se estudian las estructuras tradicionales (lineal, funcional, línea-staff), las contemporáneas (matricial, equipos, sin límites, ágiles, horizontal, celular, holocracia), Mintzberg y las herramientas para representarlas.</p><p><b>Tip para el TP3 y el final:</b> practicá dibujar organigramas a partir de un texto e identificar los criterios de departamentalización y los tipos de autoridad (línea, staff, funcional).</p>',
  temas: [
    { t: 'Fundamentos de la organización', items: ['organizar', 'estructura-org', 'org-formal-informal'] },
    { t: 'Diseño organizacional: los 6 elementos', items: ['diseno-org', 'especializacion', 'departamentalizacion', 'cadena-mando', 'tramo-control', 'centralizacion', 'formalizacion', 'requisitos-diseno', 'mecanicista-organica'] },
    { t: 'Diseños tradicionales', items: ['estructura-lineal', 'estructura-funcional', 'linea-staff'] },
    { t: 'Diseños contemporáneos', items: ['disenos-contemporaneos', 'matricial', 'estructura-equipos', 'sin-limites', 'estructuras-agiles', 'estructura-horizontal', 'estructuras-celulares', 'holocracia'] },
    { t: 'Modelo de Henry Mintzberg', items: ['mintzberg', 'mintzberg-config'] },
    { t: 'Nuevas formas de coordinación', items: ['coordinacion', 'trabajo-remoto', 'org-red', 'ecosistemas'] },
    { t: 'Representación: organigramas, manuales y cursogramas', items: ['organigrama', 'manuales', 'cursogramas', 'simbolos-iram'] }
  ]
});

m.c({ id: 'organizar', t: 'Organizar y la necesidad de estructura',
  r: 'Organizar es dotar a la empresa de todos los elementos para funcionar; cuando crece, la división del trabajo y las responsabilidades se plasman en una estructura.',
  d: `<p>Al nacer, una o pocas personas hacen todo. Al crecer se diferencian áreas (para aprovechar la <b>especialización</b>) y se crean niveles de supervisión (para asegurar la <b>coordinación</b>). Esa división se formaliza en la <b>estructura de la organización</b>.</p>`,
  k: ['Crecimiento → especialización + coordinación → estructura.', 'TP3: crecer "hacia abajo" (delegar, crear niveles = crecimiento vertical) vs. "hacia el costado" (nuevas áreas al mismo nivel = crecimiento horizontal).'],
  q: [['U3', 3, 'A medida que se hace más compleja la organización, se necesita que esa división de trabajo y las responsabilidades se plasmen en lo que llamaremos estructura de la organización.']],
  rel: ['estructura-org', 'especializacion', 'fases-proceso'] });

m.c({ id: 'estructura-org', t: 'Estructura organizacional: concepto y definiciones',
  r: 'Sistema de responsabilidades y roles dispuesto intencionalmente para que cada uno entienda su papel y todos trabajen armónicamente hacia los objetivos; marco formal de comunicación y autoridad.',
  a: 'Kast y Rosenzweig · Strategor · Mintzberg · Robbins',
  d: `<p>Describe el marco formal de comunicación y autoridad; se establece mediante <b>organigramas y manuales</b>, que dan estabilidad y evitan conflictos entre áreas.</p>
  <table><tr><th>Autor</th><th>Definición</th></tr>
  <tr><td>Kast y Rosenzweig (1974)</td><td>Patrón establecido de relaciones entre los componentes de la organización.</td></tr>
  <tr><td>Strategor (1988)</td><td>Funciones y relaciones que determinan formalmente qué hace cada unidad y cómo se comunican.</td></tr>
  <tr><td>Mintzberg (1984)</td><td>Formas en que se divide el trabajo en tareas distintas y su posterior coordinación.</td></tr>
  <tr><td>Robbins (2008)</td><td>Marco formal mediante el cual las tareas se dividen, agrupan y coordinan.</td></tr></table>`,
  k: ['Idea común: <b>dividir</b> el trabajo y <b>coordinarlo</b>.', 'Se expresa en organigramas y manuales.'],
  q: [['U3', 4, 'La estructura organizacional es un sistema de responsabilidades y roles dispuesto intencionalmente para que cada uno de los integrantes entienda y asuma su papel'], ['U3', 5, null]],
  rel: ['diseno-org', 'organigrama', 'manuales', 'kast-rosenzweig'] });

m.c({ id: 'org-formal-informal', t: 'Organización formal e informal',
  r: 'La formal resulta del proceso normativo (objetivos, estructura, autoridad, reglas); la informal coexiste espontáneamente, con relaciones personales, afectivas y voluntarias que no se pueden planificar.',
  a: 'Pérez Gorostegui (1997)',
  d: `<table><tr><th>Formal</th><th>Informal</th></tr>
  <tr><td>Niveles jerárquicos; la autoridad se delega</td><td>Coexiste con lo establecido, sin propósito consciente</td></tr>
  <tr><td>Órdenes descendentes, información ascendente</td><td>Relaciones personales, afectivas, espontáneas, voluntarias y durables</td></tr>
  <tr><td>Deliberadamente impersonal</td><td>Reconoce aspectos no racionales: poder, creencias, valores</td></tr>
  <tr><td>Criterios de eficacia y eficiencia; reglas y normas</td><td>Legitima la confrontación como fuente de innovación</td></tr>
  <tr><td>El objetivo común sobre el individual</td><td>Relativiza la fuerza de órdenes y reglas; evita rigideces</td></tr></table>
  <p>Pérez Gorostegui: la informal "no puede ser planificada ni estructurada"; solo se puede conocerla y tratar de que funcione a favor de la organización.</p>`,
  k: ['Pregunta 36 de la guía.', 'La informal ayuda a generar ideas y adaptarse al cambio.', 'El organigrama solo muestra la formal.'],
  q: [['U3', 6, 'La organización informal es la que coexiste junto con las actividades y niveles establecidos, y se da sin un propósito conjunto consciente.'], ['U3', 7, null], ['U3', 8, null]],
  rel: ['organizacion-def', 'clasif-org', 'com-organizacional', 'organigrama'] });

m.c({ id: 'diseno-org', t: 'Diseño de la estructura organizacional: los 6 elementos',
  r: 'Proceso de elegir una estructura de tareas, responsabilidades y relaciones de autoridad, decidiendo sobre seis elementos: especialización, departamentalización, cadena de mando, tramo de control, centralización/descentralización y formalización.',
  d: `<ol><li><b>Especialización</b> (división del trabajo).</li><li><b>Departamentalización</b> (cómo se agrupan los puestos).</li><li><b>Cadena de mando</b> (quién reporta a quién).</li><li><b>Tramo de control</b> (cuántos subordinados por jefe).</li><li><b>Centralización / descentralización</b> (dónde se decide).</li><li><b>Formalización</b> (cuántas reglas escritas).</li></ol>
  <p>El reto es crear el patrón óptimo de relaciones verticales y horizontales para coordinar y motivar personas y recursos.</p>`,
  k: ['Pregunta 37 de la guía: diseño + elementos clave.', 'Mnemotecnia: "E-D-C-T-C-F" (Especialización, Departamentalización, Cadena, Tramo, Centralización, Formalización).'],
  q: [['U3', 9, 'El diseño organizacional es el proceso de elegir una estructura de tareas, responsabilidades y relaciones de autoridad dentro de las organizaciones.']],
  rel: ['especializacion', 'departamentalizacion', 'cadena-mando', 'tramo-control', 'centralizacion', 'formalizacion', 'mecanicista-organica'] });

m.c({ id: 'especializacion', t: 'Especialización',
  r: 'División del trabajo en tareas específicas: mejora habilidades y genera competencias clave, pero la sobreespecialización produce aburrimiento, fatiga, estrés, ausentismo y rotación.',
  d: `<p>A medida que las funciones se especializan, mejoran las habilidades y surgen <b>competencias clave</b> que dan ventaja competitiva.</p>
  <p><b>Sobreespecialización:</b> enfoque excesivo en una sola habilidad; desventajas humanas: aburrimiento, fatiga, estrés, mala calidad, ausentismo y rotación.</p>`,
  k: ['Ventaja: eficiencia y competencias. Riesgo: sobreespecialización.', 'Raíces: Adam Smith y Taylor.'],
  q: [['U3', 10, 'La sobreespecialización* puede dar como resultado desventajas humanas, como aburrimiento, fatiga, estrés, mala calidad, ausentismo y aumento en la rotación de personal.']],
  rel: ['economistas', 'taylor', 'departamentalizacion'] });

m.c({ id: 'departamentalizacion', t: 'Departamentalización y sus tipos',
  r: 'Agrupar puestos en unidades homogéneas según un criterio: por funciones, procesos, productos, clientes, geografía o tiempos (turnos).',
  d: `<ul><li><b>Funcional:</b> según la función (producción, ventas, finanzas, RRHH).</li><li><b>Por procesos:</b> según el flujo de productos o clientes.</li><li><b>Por productos:</b> por línea de productos (perfumes, cremas, shampoo).</li><li><b>Por clientes:</b> por tipo de cliente y necesidades (mayoristas, minoristas, gobierno).</li><li><b>Geográfica:</b> por territorio (capital, interior; norte, sur…).</li><li><b>Por tiempos:</b> por turnos (empresas que trabajan 24 h).</li></ul>
  <p><b>Departamentalización vs. especialización:</b> la primera agrupa actividades en departamentos (RRHH, Contabilidad, Ventas); la segunda separa actividades para funciones más específicas (comercio electrónico, logística internacional).</p>
  <p><b>Procedimiento recomendado:</b> listar las funciones; clasificarlas; agruparlas jerárquicamente; asignar actividades; especificar autoridad y responsabilidad; establecer líneas de comunicación.</p>`,
  e: 'TP3 · M.H. Cosméticos: Producción por <b>productos</b> (perfumes, cremas, shampoo); cremas por <b>clientes/uso</b> (manos, cuerpo, rostro); Ventas por <b>geografía</b> (capital/interior → norte, sur, este, oeste); el primer nivel es <b>funcional</b> (producción, marketing, finanzas). Design Iluminación (TP1) usa departamentalización <b>por tiempos</b> (dos turnos).',
  k: ['6 criterios: F-P-P-C-G-T.', 'Las organizaciones combinan varios criterios en distintos niveles.'],
  q: [['U3', 12, 'Consiste en agrupar puestos de trabajo en grupos homogéneos según ciertos criterios'], ['U3', 19, null]],
  rel: ['diseno-org', 'especializacion', 'organigrama', 'fayol-tga'] });

m.c({ id: 'cadena-mando', t: 'Cadena de mando, autoridad, responsabilidad y unidad de mando',
  r: 'Línea de autoridad que fluye desde la alta dirección hasta los puestos más bajos y define a quién reportar; se apoya en la autoridad, la responsabilidad y el principio de unidad de mando.',
  d: `<ul><li><b>Autoridad:</b> derecho inherente a una posición gerencial de decir a la gente qué hacer y esperar que lo haga.</li>
  <li><b>Responsabilidad:</b> obligación de realizar la tarea asignada.</li>
  <li><b>Unidad de mando:</b> una persona debe reportar a un solo gerente.</li></ul>
  <p><b>Autoridad de línea vs. de staff:</b> la de <b>línea</b> da órdenes directas a lo largo de la cadena (gerente de producción → supervisor); la de <b>staff</b> asesora y apoya sin mando directo (asesoría legal externa, asesoría económico-financiera). La <b>funcional</b> da indicaciones técnicas a quien no es su subordinado directo (en M.H., publicidad da indicaciones funcionales a desarrollo de nuevos productos).</p>
  <p><b>Delegar:</b> transferir autoridad a un subordinado para que decida; la responsabilidad final no se delega del todo.</p>`,
  k: ['Es "la base de todo modelo organizacional".', 'Línea = mando; staff = asesoramiento; funcional = autoridad técnica parcial.', 'Unidad de mando: origen militar y principio de Fayol.'],
  q: [['U3', 20, 'Es la base de todo modelo organizacional. Se trata de una línea de autoridad que fluye desde la más alta dirección hasta los puestos más bajos.']],
  rel: ['iglesia-militar', 'fayol-principios', 'linea-staff', 'tramo-control', 'matricial'] });

m.c({ id: 'tramo-control', t: 'Tramo de control',
  r: 'Cantidad de subordinados que un directivo puede dirigir con eficacia (amplitud administrativa); puede ser amplio o estrecho según las necesidades.',
  d: `<p>También llamado amplitud administrativa, extensión de mando o capacidad de control.</p>
  <ul><li><b>Tramo amplio</b> → estructura <b>plana</b> (pocos niveles): menos costos, más autonomía y comunicación rápida; pero el jefe puede sobrecargarse y supervisar menos.</li>
  <li><b>Tramo estrecho</b> → estructura <b>alta</b> (muchos niveles): supervisión cercana; pero más costo, comunicación lenta y menos autonomía.</li></ul>
  <p>Ejemplo de Robbins: con 4.096 empleados operativos, tramo 4 → 7 niveles y unos 1.365 gerentes; tramo 8 → 5 niveles y unos 585 gerentes.</p>`,
  e: 'TP3 · Estructuras A y B con igual cantidad de empleados: la de más niveles tiene tramo estrecho (control cercano, más costo) y la más plana tiene tramo amplio (menos jefes, más autonomía).',
  k: ['Amplio = plana; estrecho = alta.', 'Pregunta típica de TP3.'],
  q: [['U3', 21, 'El tramo de control hace referencia a la cantidad de trabajadores o personal que un directivo tiene bajo su mando y puede dirigir de manera eficaz.'], ['U3', 22, null]],
  rel: ['cadena-mando', 'estructura-horizontal', 'diseno-org'] });

m.c({ id: 'centralizacion', t: 'Centralización y descentralización',
  r: 'Centralización: la autoridad de decisión se concentra arriba. Descentralización: se delega hacia niveles intermedios y operativos; se vuelve necesaria cuando la jerarquía crece.',
  d: `<p>Cuando la jerarquía se alarga crecen los problemas de comunicación y coordinación y se dedica más tiempo a supervisar y menos a planear → conviene <b>descentralizar</b>. Las organizaciones jóvenes suelen centralizar; con el tiempo necesitan flexibilidad para responder al entorno.</p>`,
  k: ['Drucker: la descentralización es la llave de la productividad.', 'Feudalismo → primer antecedente de descentralización.'],
  q: [['U3', 23, 'Todo ello hace necesario descentralizar la autoridad porque así se necesita menor supervisión directa.']],
  rel: ['clasif-org', 'drucker', 'hist-edad-media', 'empowerment'] });

m.c({ id: 'formalizacion', t: 'Formalización',
  r: 'Uso de reglas y procedimientos escritos para estandarizar operaciones; alta formalización implica centralización, baja formalización implica ajuste mutuo y uso del criterio propio.',
  d: `<p>Las reglas son enunciados formales escritos que especifican los medios para alcanzar las metas. Alta formalización → autoridad centralizada; baja → ajuste mutuo entre personas que aplican su experiencia.</p>`,
  k: ['Ligada a manuales y procedimientos.', 'Alta en estructuras mecanicistas y en la burocracia.'],
  q: [['U3', 24, 'Es el uso de reglas y procedimientos escritos para estandarizar operaciones.']],
  rel: ['weber', 'manuales', 'mecanicista-organica'] });

m.c({ id: 'requisitos-diseno', t: 'Requisitos del diseño organizacional',
  r: 'La estructura funciona como estructura básica, mecanismo de operación, mecanismo de decisión y mecanismo de coordinación de las partes.',
  d: `<ul><li><b>Estructura básica:</b> división del trabajo (vertical = jerarquía; horizontal = departamentalización); aspecto estático, "radiografía" de la organización.</li>
  <li><b>Mecanismo de operación:</b> indica qué hacer o no (descripciones de cargos, procedimientos, normas, estándares, evaluación).</li>
  <li><b>Mecanismo de decisión:</b> distribución del poder y la jerarquía de autoridad para decidir.</li>
  <li><b>Mecanismo de coordinación:</b> integra las partes y da sinergia al todo.</li></ul>`,
  k: ['Especialización vertical = jerarquía; horizontal = departamentalización.'],
  q: [['U3', 25, 'La estructura básica define como se dividirá la tarea de la empresa (a través de la especialización vertical, llamada Jerarquía y de la especialización horizontal, llamada Departamentalización)']],
  rel: ['diseno-org'] });

m.c({ id: 'mecanicista-organica', t: 'Estructuras mecanicistas y orgánicas',
  r: 'Mecanicista: rígida, centralizada, muy formalizada, para entornos estables. Orgánica: flexible, descentralizada, poco formalizada, con equipos interfuncionales, para entornos dinámicos.',
  a: 'Robbins y Coulter (2022) · Daft (2016)',
  d: `<table><tr><th></th><th>Mecanicista</th><th>Orgánica</th></tr>
  <tr><td>Rasgos</td><td>Alta especialización, departamentos rígidos, cadena de mando clara, poca autonomía, alta formalización</td><td>Descentralización, poca formalización, equipos interfuncionales, libre flujo de información</td></tr>
  <tr><td>Prioriza</td><td>Eficiencia y estandarización (limita la innovación)</td><td>Innovación y respuesta rápida (desafíos de coordinación)</td></tr>
  <tr><td>Estrategia</td><td>Control y reducción de costos</td><td>Innovación y flexibilidad</td></tr>
  <tr><td>Tamaño</td><td>Grandes y complejas</td><td>Más pequeñas</td></tr>
  <tr><td>Tecnología</td><td>Rutinaria</td><td>No rutinaria</td></tr>
  <tr><td>Entorno</td><td>Estable</td><td>Dinámico e incierto</td></tr></table>`,
  k: ['4 factores de contingencia: estrategia, tamaño, tecnología, entorno.', 'Los diseños tradicionales tienden a ser mecanicistas.'],
  q: [['U3', 27, 'Las estructuras mecanicistas se caracterizan por su rigidez, control centralizado y formalización elevada.'], ['U3', 29, null]],
  rel: ['contingencias', 'disenos-contemporaneos', 'formalizacion', 'vuca'] });

/* ---------- Tradicionales ---------- */
m.c({ id: 'estructura-lineal', t: 'Estructura lineal (simple)',
  r: 'La decisión se concentra en una persona; cada subordinado reporta a un solo jefe. Autoridad única, centralización y forma piramidal.',
  d: `<p><b>Características:</b> autoridad lineal o única; líneas formales de comunicación; centralización; configuración piramidal; relaciones de subordinación con líneas rectas enteras.</p>
  <table><tr><th>Ventajas</th><th>Desventajas</th></tr><tr><td>Decisiones y ejecución fáciles; sin conflictos de autoridad; clara y sencilla; útil en pequeñas empresas; disciplina fácil</td><td>Falta de especialización; jefe sobrecargado; comunicación solo descendente; posible abuso de poder; decide una sola persona</td></tr></table>`,
  k: ['Origen militar. Ideal para pymes.', 'Cumple la unidad de mando.'],
  q: [['U3', 31, 'En esta estructura la actividad decisional se concentra en una sola persona'], ['U3', 32, null]],
  rel: ['iglesia-militar', 'estructura-funcional', 'linea-staff', 'mintzberg-config'] });

m.c({ id: 'estructura-funcional', t: 'Estructura funcional',
  r: 'Divide el trabajo por especialidad: cada subordinado reporta a varios supervisores especializados a la vez (autoridad funcional o dividida); origen en Taylor.',
  d: `<p><b>Características:</b> autoridad funcional o dividida (ningún superior tiene autoridad total); descentralización; comunicación directa; énfasis en la especialización.</p>
  <table><tr><th>Ventajas</th><th>Desventajas</th></tr><tr><td>Máxima especialización; mejor supervisión técnica; comunicación directa y rápida</td><td>Se diluye la autoridad y la disciplina; problemas para distribuir autoridad; el subordinado puede consultar al especialista equivocado; competencia y conflictos entre especialistas; subordinación múltiple confunde objetivos</td></tr></table>`,
  k: ['Rompe la unidad de mando (varios jefes).', 'Es la supervisión funcional de Taylor.'],
  q: [['U3', 33, 'Autoridad funcional o dividida: cada subordinado se reporta a varios supervisores especializados simultáneamente.'], ['U3', 34, null]],
  rel: ['taylor', 'estructura-lineal', 'linea-staff'] });

m.c({ id: 'linea-staff', t: 'Estructura línea-staff',
  r: 'Combina la lineal y la funcional: predomina la autoridad de mando lineal, y órganos de staff brindan asesoría especializada sin autoridad de mando.',
  d: `<p><b>Características:</b> predomina la autoridad lineal; coexisten líneas formales con comunicación directa entre línea y staff; separación de roles (línea = cargos gerenciales; staff = apoyo y asesoría).</p>
  <table><tr><th>Ventajas</th><th>Desventajas</th></tr><tr><td>Asesoría especializada sin perder la autoridad de línea; trabajo coordinado; mejor cooperación y comunicación</td><td>Conflictos entre línea y staff; costos más altos; difícil equilibrio entre ambos</td></tr></table>`,
  e: 'TP3 · ACERÍN S.A.: el Gerente General tiene staff externo (Asesoría Legal) e interno (Asesoría Económico-Financiera); las gerencias de Producción, Comercialización y Administración son línea.',
  k: ['Lineal → pymes simples; línea-staff → empresas medianas/grandes que necesitan expertos.', 'En el organigrama, el staff se dibuja al costado con línea lateral.'],
  q: [['U3', 35, 'Posee una estructura organizacional que combina la estructura lineal con la funcional, pero predomina la autoridad de mando de la estructura lineal.'], ['U3', 36, null]],
  rel: ['estructura-lineal', 'estructura-funcional', 'cadena-mando', 'organigrama'] });

/* ---------- Contemporáneos ---------- */
m.c({ id: 'disenos-contemporaneos', t: 'Diseños contemporáneos: por qué aparecen',
  r: 'Ante entornos dinámicos y tecnológicos, buscan organizaciones flexibles que combinen especialización con colaboración, autonomía y adaptación: matricial y de proyectos, de equipos y sin límites.',
  d: `<p>No eliminan la estructura: <b>cambian la forma de coordinar y de distribuir la autoridad</b>. Cuanto más flexible es una estructura, más importan la comunicación y la coordinación (¿cómo alinear equipos, compartir información, decidir sin perder responsabilidades, coordinar a distancia?).</p>
  <p>Aun así, matricial, equipos y sin límites mantienen rasgos jerárquicos; la estructura <b>horizontal</b> profundiza la transformación.</p>`,
  k: ['Pregunta 38 de la guía: tradicionales vs. contemporáneas.', 'Tradicionales → mecanicistas; contemporáneas → orgánicas.'],
  q: [['U3', 37, 'los diseños contemporáneos no eliminan necesariamente la estructura: cambian la forma de coordinar el trabajo y distribuir la autoridad.']],
  rel: ['mecanicista-organica', 'matricial', 'estructura-equipos', 'sin-limites', 'estructura-horizontal'] });

m.c({ id: 'matricial', t: 'Estructura matricial y de proyectos',
  r: 'La matricial asigna especialistas de áreas funcionales a proyectos y crea una cadena de mando dual (gerente funcional + gerente de proyecto); en la de proyectos se pasa de proyecto en proyecto.',
  d: `<p><b>Matricial:</b> especialistas asignados a proyectos que vuelven a su área al terminar; <b>dos jefes</b> que comparten autoridad. <b>De proyectos:</b> los empleados trabajan continuamente en proyectos.</p>
  <table><tr><th>Ventajas</th><th>Desventajas</th></tr><tr><td>Comunicación fluida; productos más innovadores; no hay que realinear equipos en cada proyecto; flexibilidad para redirigir recursos; buena para la transformación digital; ahorra costos; forma futuros gerentes</td><td>Conflictos entre directores funcionales y de proyecto por recursos; conflictos por depender de dos líderes; demasiada independencia; comunicación ineficiente sin protocolos; requiere tecnología</td></tr></table>`,
  k: ['Rompe la unidad de mando (dos jefes).', 'Ejemplo: áreas funcionales en columnas × equipos de producto en filas.'],
  q: [['U3', 38, 'La matricial crea una cadena de mando dual en la que los empleados tienen dos gerentes'], ['U3', 40, null], ['U3', 41, null]],
  rel: ['disenos-contemporaneos', 'cadena-mando', 'mintzberg-config'] });

m.c({ id: 'estructura-equipos', t: 'Estructura de equipos',
  r: 'Organiza el trabajo alrededor de equipos multidisciplinarios con autonomía y responsabilidad compartida; el equipo es la unidad central de trabajo.',
  d: `<p>Del trabajo por áreas al trabajo colaborativo: personas de distintas áreas colaboran hacia un objetivo común. Aporta a la innovación por la mezcla de perspectivas.</p>`,
  k: ['El equipo reemplaza al departamento como unidad básica.'],
  q: [['U3', 42, 'el equipo se convierte en una unidad central de trabajo, con mayor colaboración, autonomía y responsabilidad compartida.']],
  rel: ['equipos-eficaces', 'disenos-contemporaneos'] });

m.c({ id: 'sin-limites', t: 'Organización sin límites (virtual, en red, modular)',
  r: 'Reduce las barreras internas (entre áreas y niveles) y externas (con proveedores, clientes, socios); formas: virtual, en red y modular.',
  d: `<ul><li><b>Virtual:</b> núcleo reducido de personal + especialistas externos según necesidad.</li>
  <li><b>En red:</b> se concentra en lo esencial y terceriza otras funciones.</li>
  <li><b>Modular:</b> proveedores aportan componentes que luego se integran en el producto final.</li></ul>
  <p>En común: usan recursos y capacidades que no están dentro de la propia empresa; la organización funciona como parte de una red.</p>`,
  k: ['Pregunta U3: tipos de estructura sin límites.', 'Virtual · En red · Modular.'],
  q: [['U3', 43, 'la organización ya no funciona como una unidad aislada, sino como parte de una red.'], ['U3', 44, null]],
  rel: ['org-red', 'disenos-contemporaneos', 'ecosistemas'] });

m.c({ id: 'estructuras-agiles', t: 'Estructuras ágiles',
  r: 'Equipos pequeños y multidisciplinarios con autonomía para decidir, que trabajan en ciclos cortos de mejora: hacer → probar → aprender → mejorar.',
  d: `<p><b>Ser ágil ≠ trabajar más rápido; ser ágil = aprender y adaptarse más rápido.</b></p>`,
  e: 'Mejorar una tienda online: detectar abandono de compras → proponer mejora → implementarla y probarla → observar → aprender y ajustar.',
  k: ['Ciclo: HACER → PROBAR → APRENDER → MEJORAR → VOLVER A HACER.'],
  q: [['U3', 46, 'Las estructuras ágiles utilizan equipos pequeños y multidisciplinarios, con autonomía para tomar decisiones y trabajar mediante ciclos cortos de mejora.']],
  rel: ['liderazgo-agil', 'design-thinking', 'management30'] });

m.c({ id: 'estructura-horizontal', t: 'Estructura organizativa horizontal',
  r: 'Reduce los niveles jerárquicos, potencia la autonomía, descentraliza las decisiones y promueve la colaboración transversal; para Ostroff es la más apropiada para la era de la información.',
  a: 'Ostroff (2018) · Valdés Herrera (2010) · Robbins y Coulter (2022) · Daft (2016) · Right (2018) · Huebsch (2018)',
  d: `<p><b>Características:</b> colaboración transversal (la información circula fluida; redes de cooperación, Daft); autonomía y autogestión (más compromiso, Right); innovación y adaptación (menos burocracia).</p>
  <table><tr><th>Ventajas</th><th>Desventajas</th></tr><tr><td>Empoderamiento del talento y pertenencia; decisiones más rápidas (Valdés Herrera); cultura de confianza: autoridad por competencias, no por cargos; mayor satisfacción y retención</td><td>Ambigüedad de roles y responsabilidades; difícil en corporaciones grandes (Huebsch); riesgo de ineficiencia, duplicación o falta de control sin liderazgo distribuido</td></tr></table>`,
  e: 'Farmacity (Argentina) en retail e innovación; Netflix y Spotify con células autónomas.',
  k: ['Preguntas 40 de la guía y 18–20 del repaso de U3.', 'Es una profundización de los diseños contemporáneos.'],
  q: [['U3', 48, 'La estructura organizativa horizontal es un modelo que reduce los niveles jerárquicos y potencia la autonomía de los empleados.'], ['U3', 50, null], ['U3', 51, null]],
  rel: ['tramo-control', 'empowerment', 'management30', 'estructuras-celulares'] });

m.c({ id: 'estructuras-celulares', t: 'Estructuras celulares',
  r: 'Organizan la empresa en unidades pequeñas y autónomas ("células") coordinadas por un propósito común: autonomía local con sinergia global.',
  a: 'Miles et al. (1997)',
  d: `<table><tr><th>Ventajas</th><th>Desventajas</th></tr><tr><td>Flexibilidad, innovación continua, motivación por mayor control de los procesos</td><td>Sin coordinación, las células se aíslan, duplican esfuerzos o compiten entre sí</td></tr></table>`,
  k: ['Diferencia con las tradicionales: no hay departamentos jerárquicos sino células autónomas.'],
  q: [['U3', 53, 'este modelo combina la autonomía local con la sinergia global']],
  rel: ['estructura-horizontal', 'holocracia'] });

m.c({ id: 'holocracia', t: 'Holocracia (holacracy)',
  r: 'Modelo que distribuye la autoridad en roles dinámicos en lugar de cargos fijos, eliminando la jerarquía tradicional (Robertson, 2015).',
  a: 'Brian Robertson (2015)',
  d: `<table><tr><th>Ventajas</th><th>Desventajas</th></tr><tr><td>Responsabilidad compartida, transparencia, capacidad de respuesta</td><td>Requiere cultura sólida; confunde en empresas tradicionales; capacitación constante para redefinir roles</td></tr></table>`,
  k: ['Roles, no cargos.'],
  q: [['U3', 54, 'La holocracia (holacracy) es un modelo de gestión que distribuye la autoridad en roles dinámicos en lugar de cargos fijos.']],
  rel: ['estructuras-celulares', 'estructura-horizontal'] });

/* ---------- Mintzberg ---------- */
m.c({ id: 'mintzberg', t: 'Modelo de Mintzberg: las cinco partes de la organización',
  r: 'Modelo basado en la división del trabajo y la coordinación, con cinco partes: ápice estratégico, línea media, núcleo de operaciones, tecnoestructura y staff de apoyo (más la ideología).',
  a: 'Henry Mintzberg',
  d: `<ul><li><b>Ápice estratégico:</b> la alta dirección (quien tuvo la idea que originó la organización).</li>
  <li><b>Línea media:</b> administradores intermedios entre el ápice y los operarios.</li>
  <li><b>Núcleo de operaciones:</b> quienes hacen el trabajo básico.</li>
  <li><b>Tecnoestructura:</b> analistas que diseñan sistemas de planificación y control del trabajo (estandarizan).</li>
  <li><b>Staff de apoyo:</b> servicios indirectos (comedor, legales, RRHH).</li></ul>
  <p>Además, la <b>ideología o cultura</b>: valores, creencias y supuestos compartidos. No todas las organizaciones tienen las 5 partes. El propósito de la estructura es <b>coordinar el trabajo dividido</b>.</p>`,
  k: ['Pregunta 39 de la guía: elementos + configuraciones.', '5 partes: ápice, línea media, núcleo, tecnoestructura, staff (+ ideología).'],
  q: [['U3', 55, 'se basa en dos factores clave, que son: la coordinación de tareas y la división de trabajo'], ['U3', 56, null]],
  rel: ['mintzberg-config', 'estructura-org', 'roles-gerenciales'] });

m.c({ id: 'mintzberg-config', t: 'Configuraciones de Mintzberg',
  r: 'Estructura simple, burocracia mecánica, burocracia profesional, organización divisional y adhocracia; se distinguen por el peso de cada parte y el mecanismo de coordinación.',
  a: 'Henry Mintzberg',
  d: `<table><tr><th>Configuración</th><th>Coordinación</th><th>Rasgos</th></tr>
  <tr><td><b>Estructura simple</b></td><td>Supervisión directa del ápice</td><td>Mínimo de personal y de línea media</td></tr>
  <tr><td><b>Burocracia mecánica</b></td><td>Estandarización del trabajo</td><td>Gran estructura administrativa (tecnoestructura)</td></tr>
  <tr><td><b>Burocracia profesional</b></td><td>Conocimiento (estandarización de habilidades)</td><td>Profesionales entrenados en el núcleo, mucho staff de apoyo, poca línea media</td></tr>
  <tr><td><b>Divisional</b></td><td>Estandarización de productos (resultados)</td><td>Divisiones con línea media muy autónoma</td></tr>
  <tr><td><b>Adhocracia</b></td><td>Equipos y compromiso común (ajuste mutuo)</td><td>Organizaciones complejas; tienden a desaparecer línea y staff</td></tr></table>
  <p>Todas las organizaciones corresponden a alguna configuración.</p>`,
  e: 'Kiosco → simple. Fábrica automotriz → burocracia mecánica. Hospital o universidad → burocracia profesional. Holding con divisiones → divisional. Agencia de innovación o startup tecnológica → adhocracia.',
  k: ['5 configuraciones.', 'Burocracia profesional = universidades y hospitales.'],
  q: [['U3', 57, 'todas las organizaciones, sin excepción, corresponden a una configuración.'], ['U3', 58, null], ['U3', 59, null]],
  rel: ['mintzberg', 'weber', 'matricial'] });

/* ---------- Coordinación ---------- */
m.c({ id: 'coordinacion', t: 'Nuevas formas de coordinación organizacional',
  r: 'La globalización y la digitalización redujeron la eficacia de las jerarquías; la coordinación ya no depende solo de la jerarquía sino de la colaboración transversal y las herramientas digitales.',
  a: 'Daft (2016) · Castells (2009) · Robbins y Coulter (2022)',
  d: `<p>Castells: vivimos en una <b>sociedad en red</b> donde el flujo de información y la cooperación son la base de la competitividad. Tres modelos clave: <b>trabajo remoto</b>, <b>organizaciones en red</b> y <b>ecosistemas colaborativos</b>.</p>`,
  k: ['Pregunta U3 24: qué aportan.'],
  q: [['U3', 61, 'la coordinación ya no depende solo de la jerarquía, sino de la colaboración transversal y el uso de herramientas digitales.']],
  rel: ['trabajo-remoto', 'org-red', 'ecosistemas'] });

m.c({ id: 'trabajo-remoto', t: 'Trabajo remoto',
  r: 'Realización de tareas fuera de la oficina con plataformas digitales; amplía las fronteras organizacionales y da flexibilidad, pero exige protocolos, evaluación del desempeño y liderazgo cercano.',
  a: 'Robbins y Coulter (2022) · Messenger (2019)',
  d: `<table><tr><th>Ventajas</th><th>Desafíos</th></tr><tr><td>Menos costos de infraestructura; conciliación vida laboral-personal; talento sin límites geográficos</td><td>Protocolos claros de comunicación; evaluación del desempeño; liderazgo cercano. Sin eso: aislamiento y pérdida de compromiso (Messenger)</td></tr></table>
  <p>Para el administrador: promover autonomía, cohesión y confianza sin supervisión física. El teletrabajo es hoy un <b>nuevo estándar</b>.</p>`,
  e: 'Durante la pandemia, pymes argentinas usaron Zoom y Trello (o Slack) para sostener la productividad.',
  k: ['Desafío clave: confianza y coordinación a distancia.'],
  q: [['U3', 62, 'El trabajo remoto (remote work) consiste en la realización de tareas fuera del espacio físico tradicional de la oficina'], ['U1A', 34, 'Hoy el teletrabajo ya no es una excepción']],
  rel: ['coordinacion', 'com-digital', 'etica-control'] });

m.c({ id: 'org-red', t: 'Organizaciones en red',
  r: 'Colaboración entre empresas, instituciones o profesionales que coordinan actividades sin una jerarquía única, intercambiando recursos y capacidades.',
  a: 'Daft (2016) · Castells (2009)',
  d: `<table><tr><th>Ventajas</th><th>Desafíos</th></tr><tr><td>Especialización; menos costos al compartir servicios; innovación conjunta</td><td>Requiere confianza y coordinación efectiva; si no, la red se fragmenta (Castells)</td></tr></table>`,
  e: 'Pymes misioneras que tercerizan marketing y programación en redes de servicios digitales.',
  k: ['Sin jerarquía única.'],
  q: [['U3', 63, 'se basan en la colaboración entre empresas, instituciones o profesionales que coordinan actividades sin necesidad de jerarquía única.']],
  rel: ['sin-limites', 'ecosistemas'] });

m.c({ id: 'ecosistemas', t: 'Ecosistemas colaborativos',
  r: 'Espacios donde empresas, universidades, emprendedores y gobiernos interactúan para promover la innovación abierta (Chesbrough).',
  a: 'Chesbrough (2014) · Porter (2019)',
  d: `<table><tr><th>Ventajas</th><th>Desafíos</th></tr><tr><td>Nuevos negocios, aprendizaje colectivo, inversiones conjuntas</td><td>Acuerdos claros, articular intereses diversos, gobernanza y compromiso a largo plazo (Porter)</td></tr></table>`,
  e: 'Silicon Misiones: Estado + universidades + startups tecnológicas.',
  k: ['Innovación abierta (open innovation).'],
  q: [['U3', 64, 'Los ecosistemas colaborativos (collaborative ecosystems) son espacios donde empresas, universidades, emprendedores y gobiernos interactúan para promover innovación abierta'], ['U3', 65, null]],
  rel: ['org-red', 'coordinacion'] });

/* ---------- Representación ---------- */
m.c({ id: 'organigrama', t: 'Organigramas',
  r: 'Representación gráfica de la estructura formal: funciones, sectores, jerarquías y dependencias; simplifica y comunica cómo se distribuye el trabajo.',
  a: 'Chiavenato (2020) · Robbins y Coulter (2022) · Mintzberg (2013)',
  d: `<table><tr><th>Ventajas (Mintzberg)</th><th>Desventajas (Robbins y Coulter)</th></tr><tr><td>Muestran claramente la jerarquía; identifican duplicaciones o vacíos; ayudan a delegar y dan transparencia</td><td>Solo reflejan la estructura <b>formal</b> (no la informal); son estáticos (hay que actualizarlos); no explican procesos ni comunicación</td></tr></table>
  <p><b>Formas de representación:</b> piramidales (vertical, lineal, horizontal) y circulares (circular, semicircular). <b>Digitales:</b> Lucidchart, Canva, PowerPoint, Visio (edición rápida, trabajo en tiempo real, exportación). La cátedra enseña a hacerlos a mano para ejercitar el razonamiento.</p>
  <p><b>Cómo armar uno (TP3):</b> 1) ubicar la Gerencia General arriba; 2) staff al costado con línea lateral; 3) gerencias (primer nivel) en línea; 4) bajar subgerencias, departamentos, divisiones, secciones; 5) indicar los niveles; 6) identificar el criterio de departamentalización de cada nivel.</p>`,
  k: ['Preguntas 21 y 22 del repaso de U3.', 'Solo estructura formal.', 'TP Integrador, etapa 3: graficar el organigrama.'],
  q: [['U3', 68, 'El organigrama es la representación gráfica de la estructura formal de una organización'], ['U3', 69, null], ['U3', 71, null]],
  rel: ['estructura-org', 'departamentalizacion', 'linea-staff', 'org-formal-informal'] });

m.c({ id: 'manuales', t: 'Manuales administrativos',
  r: 'Cuerpo sistemático que describe las actividades de los miembros y los procedimientos para cumplirlas; los más usados son el de organización y el de procedimientos.',
  d: `<p><b>Tipos:</b> de organización, de procedimientos, de misiones y funciones, de políticas, para especialistas, del empleado, de propósitos múltiples.</p>
  <p><b>Manual de organización:</b> describe la organización formal; para cada puesto: objetivos, funciones, autoridad y responsabilidad. Partes: índice, introducción, instrucciones de uso, cuerpo, terminología. Antes hay que definir niveles, misiones, funciones (operativas, de servicio, de asesoramiento), atribuciones, autoridad, controles y autorizaciones de firma.</p>
  <p><b>Manual de procedimientos:</b> analiza o define circuitos administrativos (procedimiento = pasos para lograr un objetivo): funciones y tareas, formularios, archivos, controles. Ventajas: normatiza tareas estándar y <b>decisiones programadas</b>, evita superposiciones, facilita inducir a nuevos empleados, evita improvisar, refleja el nivel de organización. Estructura: objetivos, responsabilidad, instrucciones, normas y procedimientos (cursogramas, formularios, anexos).</p>`,
  k: ['Pregunta 23 del repaso de U3.', 'Deben estar escritos con claridad y lenguaje sencillo.'],
  q: [['U3', 74, 'Manual administrativo es el cuerpo sistemático que contiene la descripción de las actividades que deben ser desarrolladas por los miembros de la organización y los procedimientos a través de los cuales esas actividades deberán ser cumplidas.'], ['U3', 75, null], ['U3', 76, null]],
  rel: ['formalizacion', 'tipos-planes', 'cursogramas', 'tipos-decisiones'] });

m.c({ id: 'cursogramas', t: 'Cursogramas',
  r: 'Representación gráfica de procedimientos o rutinas administrativas: la secuencia de operaciones de un circuito, con símbolos y reglas (normas ASME, ASA, IRAM).',
  d: `<p>No hay universalidad de criterios, pero todo sistema tiene <b>símbolos</b> y <b>reglas</b>.</p>
  <ul><li><b>ASME:</b> Sociedad Norteamericana de Ingenieros Mecánicos (procesos industriales).</li><li><b>ASA:</b> American Standard Association (procesamiento de información).</li><li><b>IRAM:</b> Instituto Argentino de Racionalización de Materiales (procedimientos administrativos; normas 34501 y 34502).</li></ul>
  <p><b>Orientación del diseño (IRAM 34502):</b> sentido <b>descendente</b> dentro de la columna de cada unidad funcional; de <b>izquierda a derecha</b> para pasar información de una unidad a otra. Aclaraciones: junto a los símbolos o en una columna propia.</p>
  <p><b>Digitales:</b> Lucidchart, Miro (TP3/TP5: cursograma de inscripción de alumnos exportado a PDF).</p>`,
  k: ['Pregunta 24 del repaso de U3.', 'Columnas = sectores; arriba-abajo dentro del sector; izquierda-derecha entre sectores.'],
  e: 'TP3 · Inscripción: <b>Alumno</b> solicita y entrega documentación → <b>Informes</b> recibe, controla, ¿correcta? (alternativa): NO → devuelve; SÍ → carga en sistema, emite comprobante, al final del día envía a Secretaría → <b>Secretaría Académica</b> recibe, controla, archiva definitivo.',
  q: [['U3', 78, 'Los cursogramas administrativos son la representación gráfica de los procedimientos o rutinas administrativas.'], ['U3', 79, null], ['U3', 87, null], ['U3', 90, null]],
  rel: ['simbolos-iram', 'manuales'] });

m.c({ id: 'simbolos-iram', t: 'Símbolos de cursograma (Norma IRAM 34501)',
  r: 'Actividades (operación, control, demora, archivo transitorio y definitivo, operación y control, destrucción), cursos de acción (alternativa, traslado, toma de información), unión (proceso no representado, conector) y soporte (formulario).',
  d: `<table><tr><th>Grupo</th><th>Símbolo</th><th>Significado</th></tr>
  <tr><td rowspan="7">Actividades</td><td>Operación (círculo)</td><td>Elaborar, modificar o incorporar información; decidir (recibe, entrega, emite)</td></tr>
  <tr><td>Control (cuadrado)</td><td>Verificar, cotejar, comprobar</td></tr>
  <tr><td>Operación y control simultáneos</td><td>Ambas a la vez</td></tr>
  <tr><td>Demora</td><td>Detención transitoria esperando un acontecimiento</td></tr>
  <tr><td>Archivo transitorio</td><td>Almacenamiento temporario</td></tr>
  <tr><td>Archivo definitivo</td><td>Almacenamiento permanente</td></tr>
  <tr><td>Destrucción</td><td>Eliminación de la información</td></tr>
  <tr><td rowspan="3">Cursos de acción</td><td>Alternativa (rombo)</td><td>Distintos caminos posibles</td></tr>
  <tr><td>Traslado (flecha)</td><td>Desplazamiento físico del soporte</td></tr>
  <tr><td>Toma de información</td><td>Pasa información sin mover el soporte</td></tr>
  <tr><td rowspan="2">Unión</td><td>Proceso no representado</td><td>Acciones que se desconocen o no interesa mostrar</td></tr>
  <tr><td>Conector</td><td>Nexo entre procedimientos</td></tr>
  <tr><td>Soporte</td><td>Formulario</td><td>Documento u otro soporte de información</td></tr></table>`,
  k: ['Traslado = se mueve el papel; toma de información = solo se mira/copia.'],
  q: [['U3', 82, null], ['U3', 83, 'Toda acción de elaboración, modificación o incorporación de información o decisión.'], ['U3', 86, null]],
  rel: ['cursogramas'] });
})();
