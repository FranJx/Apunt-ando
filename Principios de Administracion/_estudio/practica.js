/* PRÁCTICA — Ejercicios tipo de los Trabajos Prácticos con resolución desarrollada */
(function () {
const m = MATERIA('payo');

m.practica([
  /* ---------- TP1 ---------- */
  { t: 'Eficiencia: las dos fábricas de mermelada', u: 'u1', tp: 'TP1', fuente: ['TP1', 3], c: ['eficacia-eficiencia'],
    enun: '<p>Dos empresas competidoras fabricantes de mermelada se fijaron como objetivo para febrero envasar 10.000 tarros de 250 g al día. Ambas lo consiguieron con igual calidad, pero con <b>costos diferentes</b>. ¿Se puede afirmar que: a) las dos son igualmente eficientes; b) una es más eficiente que la otra; c) ninguna es eficiente?</p>',
    sol: '<p><b>Respuesta: b) una es más eficiente que la otra.</b></p><p>Las dos son <b>eficaces</b> (lograron el objetivo de 10.000 tarros con la calidad pedida). Pero la eficiencia mide la relación entre resultados y recursos: la que lo logró con <b>menor costo</b> es más eficiente. La que obtuvo el objetivo al menor costo es además la más <b>efectiva</b> (eficacia + eficiencia).</p>' },

  { t: '"Tahona" como sistema abierto', u: 'u1', tp: 'TP1', fuente: ['TP1', 6], c: ['sistema', 'elementos-sistema', 'org-sistema-abierto', 'kast-rosenzweig'],
    enun: '<p>"Tahona" elabora y vende en forma artesanal pan, facturas, tortas y masas. Considerándola un sistema: 1) identificar entradas, procesos, salidas y retroalimentación; 2) explicar por qué funciona como sistema abierto; 3) reconocer los subsistemas de Kast y Rosenzweig.</p>',
    sol: `<ol><li><b>Entradas:</b> harina, levadura, manteca, azúcar, energía, trabajo de panaderos y vendedores, recetas (información), dinero. <b>Proceso:</b> amasado, fermentación, horneado, decoración, exhibición y venta. <b>Salidas:</b> pan, facturas, tortas, masas; también residuos, sueldos pagados, impuestos. <b>Retroalimentación:</b> ventas diarias por producto, sobrantes, quejas o pedidos de clientes, reseñas en redes → ajustar cantidades y recetas.</li>
    <li><b>Sistema abierto:</b> depende del entorno para recibir insumos (proveedores, precios de la harina) y para colocar sus productos (clientes, competencia, normas bromatológicas); se adapta a cambios (inflación, modas como opciones sin TACC).</li>
    <li><b>Subsistemas:</b> <i>objetivos y valores</i> (lo artesanal, la calidad); <i>técnico</i> (hornos, recetas, conocimientos de panadería); <i>psicosocial</i> (relaciones y motivación del personal); <i>estructural</i> (división entre producción y mostrador, turnos); <i>administrativo</i> (el dueño o gerente que planifica, compra, controla).</li></ol>` },

  /* ---------- TP2 ---------- */
  { t: 'Verdadero o falso: tipos de planes', u: 'u2', tp: 'TP2', fuente: ['TP2', 2], c: ['objetivos', 'mision-vision', 'principios-planeamiento', 'tipos-planes', 'planeamiento-def'],
    enun: '<ol><li>Los objetivos siempre son cuantitativos.</li><li>Misión es sinónimo de visión.</li><li>Debo mantener la misma planificación aunque existan cambios en el entorno no contemplados.</li><li>Las políticas son iguales a las reglas, pero pertenecen a diferentes niveles.</li><li>Un procedimiento es un plan que indica de manera sistemática las actividades a realizar, la documentación y los sectores involucrados.</li><li>Planear es igual a la planificación.</li></ol>',
    sol: `<ol><li><b>F.</b> También hay objetivos <b>cualitativos</b> (imagen, satisfacción, calidad percibida).</li>
    <li><b>F.</b> La misión es la razón de ser (presente); la visión, lo que se quiere llegar a ser (futuro).</li>
    <li><b>F.</b> Contradice el principio de <b>flexibilidad</b>: los planes deben reevaluarse.</li>
    <li><b>F.</b> La política es una guía general que deja margen de decisión; la regla manda una acción concreta sin discrecionalidad. Son distintos tipos de plan, no el mismo en otro nivel.</li>
    <li><b>V.</b> Es la secuencia cronológica de acciones de un circuito (se representa con cursogramas).</li>
    <li><b>F.</b> Planear es la acción o proceso; la planificación (o plan) es su resultado.</li></ol>` },

  { t: '¿Qué tipo de plan es? (8 enunciados)', u: 'u2', tp: 'TP2', fuente: ['TP2', 2], c: ['tipos-planes'],
    enun: `<p>a) Recepción debe pesar y medir todas las materias primas que ingresen. b) Capacitar adecuadamente a los empleados para posibles promociones. c) Todos los días debe depositarse en el banco lo recaudado el día hábil anterior. d) "Educar es servir, y nuestra institución es servicio". e) Ventas debe facturar en cuadruplicado: original al cliente, duplicado y triplicado a contaduría, cuadruplicado en el talonario. f) Las promociones de carreras se harán en colegios secundarios de Posadas. g) La suma para sueldos administrativos del primer semestre es $6.800.000. h) El rector se propone disminuir un 20% la deserción respecto del período anterior.</p>`,
    sol: '<table><tr><td>a)</td><td><b>Regla</b></td></tr><tr><td>b)</td><td><b>Política</b></td></tr><tr><td>c)</td><td><b>Regla</b></td></tr><tr><td>d)</td><td><b>Misión</b> (propósito)</td></tr><tr><td>e)</td><td><b>Procedimiento</b></td></tr><tr><td>f)</td><td><b>Programa</b></td></tr><tr><td>g)</td><td><b>Presupuesto</b></td></tr><tr><td>h)</td><td><b>Objetivo</b> (cuantitativo, verificable)</td></tr></table><p>Truco: si dice "debe" sin margen → regla; si orienta → política; si narra pasos y copias → procedimiento; si hay $ → presupuesto; si hay una meta medible → objetivo.</p>' },

  { t: 'Escenarios para la pyme de miel', u: 'u2', tp: 'TP2', fuente: ['TP2', 3], c: ['escenarios'],
    enun: '<p>Una pyme misionera vende 2.000 frascos de miel por mes. Su variable crítica es el precio del combustible (transporte). Armá los escenarios optimista, moderado y pesimista con una acción para cada uno.</p>',
    sol: '<table><tr><th>Escenario</th><th>Supuesto</th><th>Acción</th></tr><tr><td>Optimista</td><td>Combustible estable</td><td>Reforzar ventas y planificar exportaciones</td></tr><tr><td>Moderado</td><td>Sube 10–15%</td><td>Optimizar rutas, acuerdos logísticos, trasladar parte al precio</td></tr><tr><td>Pesimista</td><td>Sube 30%</td><td>Menos entregas, priorizar mayoristas, compartir cargas con otras pymes</td></tr></table>' },

  { t: 'FODA de cremas: estrategia FO y DA (con trampa)', u: 'u2', tp: 'TP2', fuente: ['TP2', 5], c: ['foda', 'estrategias-foda'],
    enun: '<p>FODA presentado de una fabricante de productos para la piel. <b>F:</b> aumento del interés en el cuidado estético; precios bajos frente a la competencia; calidad. <b>D:</b> falta de conocimiento y confianza en la marca; falta de expansión en el territorio. <b>O:</b> preferencia de los consumidores que gustan de los productos; imagen de marca renovada y juvenil; empaques sustentables. <b>A:</b> otras marcas que incursionan; problemas en la cadena de suministro de importados. Generar una estrategia de crecimiento (FO) y una de supervivencia (DA).</p>',
    sol: `<p><b>Primero, detectá los errores del cuadro</b> (suelen preguntarlo): "aumento del interés en el cuidado estético" es externo → <b>oportunidad</b>, no fortaleza. "Imagen de marca renovada" y "empaques sustentables" son internos → <b>fortalezas</b>, no oportunidades.</p>
    <p><b>FO (crecimiento / ofensiva):</b> aprovechar el auge del cuidado estético con precio bajo y calidad: lanzar una línea juvenil en envases sustentables con campaña en redes e influencers.</p>
    <p><b>DA (supervivencia):</b> ante nuevas marcas y problemas de importación, con poca expansión y poca confianza: desarrollar proveedores nacionales alternativos y repartir muestras gratis en farmacias de puntos clave para generar confianza.</p>` },

  /* ---------- TP3 ---------- */
  { t: 'Autoridad de línea vs. staff y crecimiento de la estructura', u: 'u3', tp: 'TP3', fuente: ['TP3', 2], c: ['cadena-mando', 'linea-staff', 'organizar'],
    enun: '<p>a) Diferencia entre autoridad de línea y de staff, con ejemplo. b) Una primera etapa de crecimiento se produce "hacia abajo": ¿qué condiciones debieron darse? c) Si se vuelve a delegar otra función al mismo nivel, ¿en qué sentido creció la estructura?</p>',
    sol: '<p>a) <b>Línea:</b> autoridad de mando directo (el gerente de producción da órdenes al jefe de planta). <b>Staff:</b> asesora sin mandar (asesor legal del gerente general).</p><p>b) El dueño ya no podía hacer y supervisar todo: tuvo que <b>delegar</b> autoridad y crear un nivel jerárquico inferior → crecimiento <b>vertical</b>.</p><p>c) Al delegar otra función al mismo nivel la estructura crece <b>horizontalmente</b> (más áreas en el mismo nivel, más departamentalización).</p>' },

  { t: 'Tramo de control: estructuras A y B', u: 'u3', tp: 'TP3', fuente: ['TP3', 2], c: ['tramo-control'],
    enun: '<p>Empresa de autopartes; las estructuras A y B tienen la misma cantidad de empleados pero distinta forma (A: más niveles y pocos subordinados por jefe; B: menos niveles y más subordinados por jefe). ¿Cuál es el tramo de control de cada una? Ventajas y desventajas.</p>',
    sol: '<p>Contá subordinados directos por jefe en el gráfico del TP. En general:</p><table><tr><th></th><th>Tramo estrecho (estructura alta)</th><th>Tramo amplio (estructura plana)</th></tr><tr><td>Ventajas</td><td>Supervisión cercana, control detallado, más oportunidades de ascenso</td><td>Menos costos de jefaturas, comunicación más rápida, más autonomía</td></tr><tr><td>Desventajas</td><td>Más costo, comunicación lenta (muchos niveles), menos autonomía</td><td>Jefes sobrecargados, menos supervisión, requiere personal capacitado</td></tr></table>' },

  { t: 'ACERÍN S.A.: organigrama y criterios', u: 'u3', tp: 'TP3', fuente: ['TP3', 3], c: ['organigrama', 'departamentalizacion', 'linea-staff'],
    enun: '<p>Gerente General con staff externo (Asesoría Legal) e interno (Asesoría Económico-Financiera). Gerencias: Producción, Comercialización, Administración y Finanzas, con subgerencias, departamentos, divisiones y secciones (ver el TP). Diagramar el organigrama, indicar niveles y criterios de departamentalización.</p>',
    sol: `<pre>                  Gerente General ── Asesoría Legal (staff externo)
                         │        └──── Asesoría Económico-Financiera (staff interno)
     ┌───────────────────┼───────────────────────────┐
 Producción        Comercialización        Administración y Finanzas
 ├ Planeam. y Ctrl  ├ Planeam. Comercial    ├ Relaciones Industriales
 ├ Plantas          │  ├ Promoción          │  ├ RRHH (Rel. Laborales / Capacit. y Desarrollo)
 ├ Control Calidad  │  ├ Capacit. de Ventas │  └ Servicio Médico
 └ Dpto. Compras    │  └ Precios            └ Control y Finanzas
   (Repuestos, MP,  ├ Mercado Interno          ├ Operación Financiera
    Mat. y Serv.)   └ Mercado Externo          ├ Planeamiento Financiero
                                               └ Div. Créditos y Cobranzas</pre>
    <p><b>Niveles:</b> Gerencia General → Gerencias → Subgerencias → Departamentos → Divisiones/Secciones.</p>
    <p><b>Criterios:</b> primer nivel <b>funcional</b>; Comercialización con Mercado Interno/Externo → <b>geográfico</b> (o por clientes); Compras por tipo de insumo → por <b>productos/materiales</b>; el resto funcional.</p>` },

  { t: 'M.H. Cosméticos: niveles, autoridades y criterios', u: 'u3', tp: 'TP3', fuente: ['TP3', 4], c: ['organigrama', 'departamentalizacion', 'cadena-mando'],
    enun: '<p>Cinco niveles (Gerencia General, Gerencias, Departamentos, Divisiones, Secciones). Asesor legal permanente y asesor contable externo. Gerencias: Producción (Perfumes, Cremas → manos, cuerpo, rostro; Shampoo), Marketing (Planificación → Investigación y Desarrollo de nuevos productos; Ventas → Capital e Interior → norte, sur, este, oeste; Publicidad depende del gerente y da indicaciones funcionales a Desarrollo de nuevos productos) y Finanzas (sin estructura). Indicar tipos de autoridad y criterios.</p>',
    sol: '<p><b>Autoridades:</b> <b>línea</b> en toda la cadena Gerencia General → Gerencias → Departamentos → Divisiones → Secciones; <b>staff</b>: asesor legal (interno, permanente) y contable (externo); <b>funcional</b>: Publicidad sobre la división Desarrollo de nuevos productos.</p><p><b>Criterios:</b> Gerencias → <b>funcional</b>. Producción → <b>por productos</b> (perfumes, cremas, shampoo). Cremas → <b>por clientes/uso</b> (manos, cuerpo, rostro). Ventas → <b>geográfico</b> (capital/interior; norte, sur, este, oeste). Planificación → funcional (investigación, desarrollo).</p>' },

  { t: 'Cursograma: inscripción de alumnos', u: 'u3', tp: 'TP3', fuente: ['TP3', 5], c: ['cursogramas', 'simbolos-iram'],
    enun: '<p>Representar el proceso de inscripción en un cursograma con tres columnas: Alumno, Informes y Secretaría Académica.</p>',
    sol: '<table><tr><th>Alumno</th><th>Informes</th><th>Secretaría Académica</th></tr><tr><td>1. Inicio: solicita inscripción<br>2. Entrega documentación (formulario) →</td><td></td><td></td></tr><tr><td></td><td>3. Recibe documentación (operación)<br>4. Revisa requisitos (control)<br>5. ¿Correcta? (alternativa ◇)<br>&nbsp;&nbsp;NO → devuelve al alumno<br>&nbsp;&nbsp;SÍ → 6. Carga en el sistema (operación)<br>7. Emite comprobante → alumno<br>8. Al final del día: envía documentación (traslado) →</td><td></td></tr><tr><td>Recibe comprobante · Fin: alumno registrado</td><td></td><td>9. Recibe documentación<br>10. Control administrativo<br>11. Archivo definitivo</td></tr></table><p>Recordá: dentro de cada columna se baja; para pasar a otro sector se va de izquierda a derecha.</p>' },

  /* ---------- TP4 ---------- */
  { t: 'Maslow: ¿qué necesidad está insatisfecha?', u: 'u4', tp: 'TP4', fuente: ['TP4', 1], c: ['maslow'],
    enun: '<p>a) Agostina trabaja muy duro y tiene resultados extraordinarios, pero no la ascienden. b) Jorge es muy sociable, pero casi no ve a sus compañeros. c) A Pedro se le vence el contrato en un mes.</p>',
    sol: '<p>a) <b>Estima</b> (reconocimiento, estatus). b) <b>Sociales</b> (pertenencia, relación). c) <b>Seguridad</b> (estabilidad laboral).</p>' },

  { t: 'Herzberg: ¿higiénico o motivacional?', u: 'u4', tp: 'TP4', fuente: ['TP4', 1], c: ['herzberg'],
    enun: '<p>Clasificar: sueldo con bonos; tareas desafiantes; ser reconocido como empleado del mes; buenas relaciones con compañeros; buena iluminación y ambiente; trabajo estable con normas claras; posibilidades de desarrollo de carrera.</p>',
    sol: '<p><b>Higiénicos (extrínsecos, contexto):</b> sueldo con bonos, relaciones con compañeros, iluminación y ambiente, estabilidad y normas claras.</p><p><b>Motivacionales (intrínsecos, contenido):</b> tareas desafiantes, reconocimiento, desarrollo de carrera.</p>' },

  { t: 'Flujos de comunicación en la empresa de maquinaria hidráulica', u: 'u4', tp: 'TP4', fuente: ['TP4', 2], c: ['com-organizacional'],
    enun: '<p>a) RRHH coloca una circular en el tablón de anuncios. b) El jefe de comunicación da una entrevista en TV. c) El jefe de administración pide permiso a la directora general para ausentarse. d) Una vendedora visita a un cliente. e) El jefe de almacén informa al resto de los jefes de sección.</p>',
    sol: '<p>a) <b>Descendente</b> (formal, escrita). b) <b>Externa</b>. c) <b>Ascendente</b>. d) <b>Externa</b>. e) <b>Lateral u horizontal</b> (mismo nivel).</p>' },

  { t: 'Identificar estilos de liderazgo', u: 'u4', tp: 'TP4', fuente: ['TP4', 3], c: ['estilos-liderazgo', 'liderazgo-transaccional', 'liderazgo-transformacional', 'liderazgo-burocratico'],
    enun: '<p>a) Toma las decisiones y no pide retroalimentación. b) Busca permanentemente el apoyo de sus colaboradores. c) Implementa sistemas de acción-recompensa. d) Fomenta el respeto y la autoridad. e) Genera compromiso para que se involucren y asuman responsabilidades. f) Mantiene claro su enfoque y resuelve con ingenio.</p>',
    sol: '<p>a) <b>Autocrático</b>. b) <b>Democrático</b>. c) <b>Transaccional</b>. d) <b>Burocrático</b>. e) <b>Transformacional</b>. f) <b>Visionario</b>.</p>' },

  /* ---------- TP5 ---------- */
  { t: 'V o F: concepto e importancia del control', u: 'u5', tp: 'TP5', fuente: ['TP5', 1], c: ['control-def', 'naturaleza-control', 'etica-control'],
    enun: '<p>a) El control se debe llevar a cabo solo si se cree que las tareas no se hacen correctamente. b) El control sienta sus bases en lo planificado para obtener estándares comparables con lo logrado. c) Un proceso de control definido debería hacer sentir controlado al personal.</p>',
    sol: '<p>a) <b>F</b>: el control es permanente y forma parte del proceso administrativo, no una reacción ante sospechas. b) <b>V</b>: sin planes no hay estándares. c) <b>F</b>: el control debe ser legítimo, claro y orientado a resultados; un control que hace sentir vigilado genera desconfianza, estrés y rotación.</p>' },

  { t: 'Stock y ausentismo', u: 'u5', tp: 'TP5', fuente: ['TP5', 1], c: ['sistema-control', 'kpi', 'proceso-control'],
    enun: '<p>b) Inventario inicial 500 u, se compran 200 y se consumen 650. ¿Stock final? ¿Se cumple el mínimo de 100? c) Empresa de 40 empleados, 20 días hábiles, 60 ausencias. ¿% de ausentismo? ¿Supera el 5% esperado?</p>',
    sol: '<p><b>Stock final</b> = 500 + 200 − 650 = <b>50 unidades</b> → <b>no</b> cumple el mínimo de 100: hay que reponer (desvío de 50 u).</p><p><b>Ausentismo</b> = 60 / (40 × 20) × 100 = 60 / 800 × 100 = <b>7,5%</b> → supera el 5% en 2,5 puntos: analizar causas (clima, salud, carga) y tomar medidas.</p><p><b>Elementos (stock):</b> atributo = unidades; sensor = recuento o lector; red = sistema; centro = encargado de depósito que compara con el mínimo.</p>' },

  { t: 'Fases del proceso de control (8 situaciones)', u: 'u5', tp: 'TP5', fuente: ['TP5', 1], c: ['proceso-control'],
    enun: '<p>a) Determinar las unidades producidas en la jornada. b) Verificar que el stock real no coincide con el del sistema. c) Cambiar la composición del producto para mejorar su consistencia. d) Comprobar que un grupo ingresa 20 minutos tarde a diario. e) Definir el límite de unidades defectuosas. f) Contar y describir los productos fallados informando los motivos. g) Meta ≤ 2% de defectuosos. h) Producción real 950 vs. meta 1.000.</p>',
    sol: '<p>a) <b>Medir el desempeño</b>. b) <b>Comparar / identificar desviación</b>. c) <b>Medida correctiva</b>. d) <b>Identificar desviación</b>. e) <b>Establecer estándares</b>. f) <b>Analizar las causas</b>. g) <b>Establecer estándares</b>. h) <b>Medir y comparar</b> (desvío: −50 u, −5%).</p>' },

  { t: 'Niveles de control', u: 'u5', tp: 'TP5', fuente: ['TP5', 2], c: ['niveles-control', 'dashboards'],
    enun: '<p>a) Control de materiales e insumos. b) Control de calidad. c) Control de informes de gestión. d) Control de procesos administrativos. e) Control de la planificación estratégica. f) Control de stock. g) Proponer un dashboard de ventas semanales para control operativo.</p>',
    sol: '<p>a) <b>Operativo</b>. b) <b>Operativo</b> (táctico si se analiza por área). c) <b>Táctico</b>. d) <b>Táctico</b>. e) <b>Estratégico</b>. f) <b>Operativo</b>.</p><p>g) Dashboard: barras de ventas por día de la semana vs. meta, semáforo por sucursal (verde ≥ meta, amarillo −10%, rojo peor), top 5 productos y stock crítico.</p>' },

  { t: 'AgroVerde: control estratégico y digital', u: 'u5', tp: 'TP5', fuente: ['TP5', 2], c: ['punto-equilibrio', 'kpi', 'control-estrategico', 'control-digital', 'etica-control'],
    enun: '<p>Julio: ventas $24.000.000; costos fijos $4.000.000; costo variable unitario $600 con 20.000 unidades; 80 ausencias sobre 1.600 jornadas; agua 8.500 litros (antes 10.000). a) PE en unidades. b) KPI de ausentismo. c) % de ahorro de agua e indicador ESG. d) Dos ventajas de los dashboards. e) Un riesgo ético del control excesivo.</p>',
    sol: `<p>a) Precio unitario = 24.000.000 / 20.000 = $1.200. PE = 4.000.000 / (1.200 − 600) = <b>6.667 unidades</b> (vende 20.000: está muy por encima).</p>
    <p>b) Ausentismo = 80 × 100 / 1.600 = <b>5%</b>.</p>
    <p>c) Ahorro = (10.000 − 8.500) / 10.000 = <b>15%</b> → indicador <b>ambiental (E de ESG)</b>: consumo de agua por unidad producida.</p>
    <p>d) Información en tiempo real; detección temprana de desvíos; decisiones basadas en evidencia; acceso para todos los niveles.</p>
    <p>e) Monitorear cada minuto a los empleados sin informarles → desconfianza, estrés y rotación; control ilegítimo.</p>` },

  { t: 'Punto de equilibrio: propuestas A y B (Martens)', u: 'u5', tp: 'U5', fuente: ['U5', 22], c: ['punto-equilibrio'],
    enun: '<p>Propuesta A: CF $50.000, CVU $12. Propuesta B: CF $70.000, CVU $10. Ingreso por unidad: $20. ¿PE de cada una? ¿Cuál conviene?</p>',
    sol: '<p>A = 50.000 / (20 − 12) = <b>6.250 u</b>. B = 70.000 / (20 − 10) = <b>7.000 u</b>.</p><p>A alcanza antes el equilibrio. Las ganancias se igualan cuando 8q − 50.000 = 10q − 70.000 → q = 10.000 u: por debajo de 10.000 conviene A; por encima, B.</p>' },

  { t: 'Pareto: quejas del hotel', u: 'u5', tp: 'U5', fuente: ['U5', 16], c: ['pareto'],
    enun: '<p>75 quejas: servicio a la habitación 54; demoras en el registro 12; horario de la pileta 4; minibar 3; varios 2. Hacer el análisis de Pareto.</p>',
    sol: '<p>Ordenadas: 54 (72%, acum. 72%), 12 (16%, 88%), 4 (5,33%, 93,33%), 3 (4%, 97,33%), 2 (2,67%, 100%). Las dos primeras causas explican el <b>88%</b>: atacándolas se reducen las quejas en más del 80%.</p>' },

  { t: 'SROI de un programa de capacitación', u: 'u5', tp: 'U5', fuente: ['U5', 35], c: ['sroi'],
    enun: '<p>Un programa de capacitación agrícola invierte $1.000.000 y genera beneficios sociales valuados en $1.800.000. Calcular el SROI e interpretarlo.</p>',
    sol: '<p>SROI = 1.800.000 / 1.000.000 = <b>1,8</b>: cada peso invertido genera $1,80 de valor social. Al ser mayor que 1, el programa crea más valor del que cuesta.</p>' }
]);
})();
