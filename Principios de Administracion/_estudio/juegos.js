/* JUEGOS — datos para "Ordená la secuencia" y "Clasificá" (modo Arcade) */
(function () {
const m = MATERIA('payo');

m.juegos({
  /* items en el orden correcto (se barajan al jugar) */
  secuencias: [
    { u: 'u1', c: 'proceso-adm', t: 'Funciones del proceso administrativo', items: ['Planificación', 'Organización', 'Dirección', 'Control'] },
    { u: 'u1', c: 'rev-ind-1', t: 'Las revoluciones industriales, de la más antigua a la actual', items: ['Carbón, hierro y máquina de vapor', 'Acero, electricidad y petróleo', 'Sociedad de la información: internet y computadoras', 'Industria 4.0: IA y fábricas inteligentes'] },
    { u: 'u1', c: 'contemporaneos', t: 'Enfoques de la administración en orden cronológico', items: ['Administración científica (Taylor)', 'Teoría general de la administración (Fayol)', 'Experimentos de Hawthorne (Mayo)', 'Modelo cuantitativo (posguerra)', 'Enfoque de sistemas', 'Enfoque de contingencias', 'Management 3.0 y liderazgo ágil'] },
    { u: 'u1', c: 'elementos-sistema', t: 'Funcionamiento de un sistema', items: ['Entradas (insumos)', 'Proceso (transformación)', 'Salidas (resultados)', 'Retroalimentación'] },
    { u: 'u2', c: 'proceso-planeamiento', t: 'Proceso del planeamiento (8 etapas)', items: ['Atención a las oportunidades', 'Establecer objetivos', 'Considerar las premisas', 'Identificar alternativas', 'Comparar alternativas', 'Elegir una alternativa', 'Formular planes de apoyo', 'Convertir los planes en presupuestos'] },
    { u: 'u2', c: 'planeamiento-estrategico', t: 'Proceso de planificación estratégica (6 pasos)', items: ['Definir la misión actual', 'Análisis externo (O y A)', 'Análisis interno (F y D)', 'Formulación de estrategias', 'Implementación', 'Evaluación y mejora'] },
    { u: 'u2', c: 'horizonte', t: 'Niveles del planeamiento, de mayor a menor alcance', items: ['Estratégico · alta dirección · largo plazo', 'Táctico · gerentes medios · mediano plazo', 'Operativo · primera línea · corto plazo'] },
    { u: 'u2', c: 'certeza-riesgo', t: 'Condiciones de decisión, de más información a menos', items: ['Certeza', 'Riesgo', 'Incertidumbre'] },
    { u: 'u2', c: 'cadena-valor', t: 'Actividades primarias de la cadena de valor (recorrido del producto)', items: ['Logística interna', 'Operaciones', 'Logística externa', 'Marketing y ventas', 'Servicios posventa'] },
    { u: 'u3', c: 'organigrama', t: 'Niveles del organigrama de ACERÍN S.A., de arriba hacia abajo', items: ['Gerencia General', 'Gerencias', 'Subgerencias', 'Departamentos', 'Divisiones y secciones'] },
    { u: 'u3', c: 'cursogramas', t: 'Circuito de inscripción de alumnos (cursograma TP3)', items: ['Alumno solicita inscripción y entrega documentación', 'Informes recibe la documentación', 'Informes controla los requisitos', '¿Correcta? Si sí, carga los datos en el sistema', 'Emite el comprobante al alumno', 'Envía la documentación a Secretaría al final del día', 'Secretaría controla y archiva en forma definitiva'] },
    { u: 'u4', c: 'maslow', t: 'Pirámide de Maslow, de la base a la cima', items: ['Fisiológicas', 'Seguridad', 'Sociales', 'Estima', 'Autorrealización'] },
    { u: 'u4', c: 'tuckman', t: 'Etapas de desarrollo de un grupo (Tuckman)', items: ['Formación', 'Tormenta', 'Normalización', 'Desempeño', 'Terminación'] },
    { u: 'u4', c: 'ciclo-motivacional', t: 'Ciclo motivacional', items: ['Equilibrio interno', 'Estímulo o incentivo', 'Necesidad', 'Tensión', 'Comportamiento o acción', 'Satisfacción'] },
    { u: 'u4', c: 'cultura-org', t: 'Niveles de la cultura (Schein), del más visible al más profundo', items: ['Artefactos', 'Valores', 'Supuestos básicos'] },
    { u: 'u4', c: 'proceso-comunicacion', t: 'Proceso de comunicación', items: ['Emisor', 'Codificación', 'Mensaje por un canal', 'Decodificación', 'Receptor', 'Retroalimentación'] },
    { u: 'u5', c: 'proceso-control', t: 'Proceso básico de control (6 fases)', items: ['Establecer normas y estándares', 'Medir el desempeño real', 'Comparar estándar y desempeño', 'Identificar desviaciones', 'Analizar las causas', 'Tomar medidas correctivas'] },
    { u: 'u5', c: 'mejora-continua', t: 'Ciclo PDCA de Deming', items: ['Planificar', 'Hacer', 'Verificar', 'Actuar'] },
    { u: 'u5', c: 'tipos-control', t: 'Tipos de control según el momento', items: ['Preventivo (antes)', 'Concurrente (durante)', 'De retroalimentación (después)'] },
    { u: 'u5', c: 'sistema-control', t: 'Recorrido de la información en un sistema de control', items: ['Atributo a controlar', 'Sensor', 'Red de comunicación', 'Centro de control'] },
    { u: 'u5', c: 'pareto', t: 'Pasos para hacer un diagrama de Pareto', items: ['Listar las categorías de problemas con su frecuencia', 'Ordenarlas de mayor a menor', 'Calcular el porcentaje de cada una', 'Calcular el porcentaje acumulado', 'Atacar las pocas causas que suman cerca del 80%'] }
  ],

  /* items: [texto, índice de categoría correcta, explicación opcional] */
  clasificar: [
    { u: 'u1', c: 'eficacia-eficiencia', t: '¿Eficacia o eficiencia?', cats: ['Eficacia', 'Eficiencia'], items: [
      ['Cumplir la meta de vender 1.000 unidades', 0], ['Producir lo mismo usando menos materia prima', 1], ['Lograr el objetivo, aunque cueste más de lo previsto', 0, 'Logra el resultado: es eficaz, no necesariamente eficiente.'],
      ['Reducir el tiempo de atención por cliente', 1], ['Aprobar todas las materias del año', 0], ['Gastar menos energía por unidad producida', 1], ['"Hacer las cosas correctas"', 0], ['"Hacer las cosas correctamente"', 1]] },
    { u: 'u1', c: 'habilidades-katz', t: 'Habilidades del administrador (Katz)', cats: ['Técnica', 'Humana', 'Conceptual'], items: [
      ['Manejar el software contable', 0], ['Motivar a un equipo desanimado', 1], ['Ver a la empresa como un todo y anticipar tendencias', 2], ['Resolver un conflicto entre dos empleados', 1],
      ['Programar una máquina CNC', 0], ['Diseñar la estrategia a cinco años', 2], ['Comunicarse con empatía', 1], ['Conocer las normas de facturación', 0]] },
    { u: 'u1', c: 'roles-gerenciales', t: 'Roles gerenciales de Mintzberg', cats: ['Interpersonal', 'Informativo', 'Decisorio'], items: [
      ['Cortar la cinta en la inauguración de una sucursal', 0, 'Rol de representante (figura).'], ['Leer informes del sector y de la competencia', 1, 'Rol de monitor.'], ['Negociar un contrato con el sindicato', 2],
      ['Transmitir a su equipo lo resuelto en el directorio', 1, 'Rol de difusor.'], ['Decidir cómo repartir el presupuesto', 2, 'Asignador de recursos.'], ['Hablar con la prensa en nombre de la empresa', 1, 'Portavoz.'],
      ['Contactar a otros gerentes de la cámara empresaria', 0, 'Enlace.'], ['Lanzar un proyecto de innovación', 2, 'Emprendedor.'], ['Resolver una huelga imprevista', 2, 'Manejador de perturbaciones.'], ['Motivar y capacitar al equipo', 0, 'Líder.']] },
    { u: 'u1', c: 'pestel', t: 'Análisis PESTEL', cats: ['Político', 'Económico', 'Social', 'Tecnológico', 'Ecológico', 'Legal'], items: [
      ['Suba de la inflación', 1], ['Cambio de gobierno', 0], ['Nueva ley de teletrabajo', 5], ['Envejecimiento de la población', 2], ['Llegada de la inteligencia artificial', 3],
      ['Sequía que afecta las cosechas', 4], ['Variación del tipo de cambio', 1], ['Moda del consumo saludable', 2], ['Normas sobre residuos', 4, 'También puede verse como legal; en PESTEL, lo ambiental va en la E de ecológico.'], ['Acuerdo comercial con otro país', 0]] },
    { u: 'u1', c: 'clasif-empresas', t: 'Sector económico de la empresa', cats: ['Primario', 'Secundario', 'Terciario', 'Cuaternario'], items: [
      ['Plantación de yerba mate', 0], ['Fábrica de muebles', 1], ['Agencia de viajes', 2, 'Pregunta del TP1: presta servicios, es terciario.'], ['Empresa de desarrollo de software e I+D', 3],
      ['Aserradero que fabrica tablas', 1], ['Supermercado', 2], ['Pesca artesanal', 0], ['Laboratorio de biotecnología', 3]] },
    { u: 'u2', c: 'tipos-planes', t: '¿Qué tipo de plan es?', cats: ['Objetivo', 'Política', 'Regla', 'Procedimiento', 'Presupuesto', 'Programa'], items: [
      ['Reducir un 20% la deserción estudiantil', 0], ['Capacitar a los empleados para posibles promociones', 1], ['Depositar a diario lo recaudado el día hábil anterior', 2],
      ['Facturar en cuadruplicado: original al cliente, duplicado y triplicado a contaduría…', 3], ['$6.800.000 para sueldos del primer semestre', 4], ['Promocionar las carreras en los colegios de Posadas', 5],
      ['Pesar y medir toda materia prima que ingrese', 2], ['Preferir proveedores locales siempre que sea posible', 1], ['Aumentar la cuota de mercado al 15% en 2027', 0]] },
    { u: 'u2', c: 'tipos-decisiones', t: '¿Decisión programada o no programada?', cats: ['Programada', 'No programada'], items: [
      ['Qué hacer si un cliente paga con tarjeta sin DNI', 0], ['Cómo competir contra un producto sustituto nuevo', 1], ['Reponer stock cuando llega al mínimo', 0], ['Entrar a un mercado internacional', 1],
      ['Otorgar vacaciones según el convenio', 0], ['Responder a una pandemia', 1], ['Aplicar un descuento por pago al contado', 0], ['Fusionarse con un competidor', 1]] },
    { u: 'u2', c: 'foda', t: 'FODA: ¿interno o externo?', cats: ['Fortaleza', 'Oportunidad', 'Debilidad', 'Amenaza'], items: [
      ['Personal muy capacitado', 0], ['Crece la demanda de productos orgánicos', 1], ['Maquinaria obsoleta', 2], ['Llega una cadena internacional al mercado', 3],
      ['Marca reconocida en la región', 0], ['Nueva línea de créditos para pymes', 1], ['Poca presencia en redes sociales', 2], ['Suba del precio del combustible', 3],
      ['Aumento del interés en el cuidado estético (FODA del TP2)', 1, 'Es externo y favorable: oportunidad, aunque el TP lo ponga como fortaleza.'], ['Empaques sustentables propios', 0]] },
    { u: 'u2', c: 'cadena-valor', t: 'Cadena de valor: ¿primaria o de apoyo?', cats: ['Primaria', 'De apoyo'], items: [
      ['Recepción y almacenamiento de materias primas', 0, 'Logística interna.'], ['Selección y capacitación del personal', 1, 'RRHH.'], ['Transformar insumos en productos', 0, 'Operaciones.'], ['Contabilidad y finanzas', 1, 'Infraestructura.'],
      ['Distribución del producto terminado', 0, 'Logística externa.'], ['Investigación y desarrollo', 1, 'Desarrollo de tecnología.'], ['Publicidad en redes', 0, 'Marketing y ventas.'], ['Compra de insumos', 1, 'Abastecimiento.'], ['Atención de reclamos y garantías', 0, 'Posventa.']] },
    { u: 'u2', c: 'porter-5f', t: '¿Qué fuerza de Porter es?', cats: ['Rivalidad', 'Proveedores', 'Clientes', 'Sustitutos', 'Nuevos entrantes'], items: [
      ['Guerra de precios entre las cadenas de farmacias', 0], ['Un único proveedor de un insumo clave impone condiciones', 1], ['Un gran supermercado exige descuentos para comprar', 2],
      ['El agua saborizada le quita ventas a la gaseosa', 3], ['Abrir una heladería casi no requiere inversión', 4, 'Barreras de entrada bajas → amenaza alta.'], ['Las apps de delivery cobran comisiones altas a los restaurantes', 2], ['La margarina frente a la manteca', 3]] },
    { u: 'u2', c: 'estrategias-foda', t: 'Estrategias que surgen del FODA', cats: ['FO · Ofensiva', 'FA · Defensiva', 'DO · Adaptativa', 'DA · Supervivencia'], items: [
      ['Usar nuestra calidad para aprovechar la demanda creciente', 0], ['Bajar precios con nuestra eficiencia ante un competidor nuevo', 1], ['Mejorar nuestra mala atención porque el mercado la valora', 2],
      ['Fidelizar clientes para resistir una crisis con poca liquidez', 3], ['Exportar aprovechando el tipo de cambio y nuestra certificación', 0], ['Capacitar al personal con un programa estatal gratuito', 2]] },
    { u: 'u3', c: 'departamentalizacion', t: 'Criterio de departamentalización', cats: ['Funcional', 'Por productos', 'Geográfica', 'Por clientes', 'Por tiempos'], items: [
      ['Producción, Ventas, Finanzas, RRHH', 0], ['Perfumes, Cremas, Shampoo', 1], ['Zona norte, sur, este, oeste', 2], ['Mayoristas, minoristas, gobierno', 3],
      ['Turno mañana, tarde y noche', 4], ['Capital e interior', 2], ['Cremas para manos, cuerpo y rostro', 3, 'En M.H. se toma como criterio por tipo de cliente o uso.'], ['Marketing, Producción, Finanzas', 0]] },
    { u: 'u3', c: 'mecanicista-organica', t: '¿Estructura mecanicista u orgánica?', cats: ['Mecanicista', 'Orgánica'], items: [
      ['Alta formalización y muchas reglas', 0], ['Equipos interfuncionales', 1], ['Entorno estable y tecnología rutinaria', 0], ['Decisiones descentralizadas', 1],
      ['Cadena de mando rígida', 0], ['Libre flujo de información', 1], ['Estrategia de reducción de costos', 0], ['Estrategia de innovación', 1]] },
    { u: 'u3', c: 'cadena-mando', t: 'Tipo de autoridad', cats: ['De línea', 'De staff', 'Funcional'], items: [
      ['El gerente de producción da órdenes al jefe de planta', 0], ['Asesoría legal externa del gerente general', 1], ['Publicidad da indicaciones técnicas a Desarrollo de productos (M.H.)', 2],
      ['Asesoría económico-financiera interna', 1], ['El supervisor asigna tareas a los operarios', 0], ['Calidad fija cómo deben inspeccionar en todas las plantas', 2]] },
    { u: 'u3', c: 'mintzberg', t: 'Partes de la organización (Mintzberg)', cats: ['Ápice estratégico', 'Línea media', 'Núcleo de operaciones', 'Tecnoestructura', 'Staff de apoyo'], items: [
      ['El directorio y el gerente general', 0], ['Los jefes de departamento', 1], ['Los operarios que fabrican', 2], ['Los analistas que diseñan los procedimientos', 3],
      ['El comedor y la asesoría legal', 4], ['Los docentes que dan clase en una universidad', 2], ['Quienes planifican la producción y el control de calidad', 3]] },
    { u: 'u3', c: 'simbolos-iram', t: 'Símbolos del cursograma (IRAM)', cats: ['Operación', 'Control', 'Alternativa', 'Archivo', 'Traslado'], items: [
      ['Emite el comprobante', 0], ['Verifica que la documentación esté completa', 1], ['¿Está aprobado? Sí / No', 2], ['Guarda el legajo en forma definitiva', 3],
      ['Envía los formularios a contaduría', 4], ['Carga los datos en el sistema', 0], ['Coteja la factura con la orden de compra', 1]] },
    { u: 'u4', c: 'herzberg', t: 'Herzberg: ¿higiénico o motivacional?', cats: ['Higiénico', 'Motivacional'], items: [
      ['Sueldo con bonos', 0, 'El salario es higiénico: su falta genera insatisfacción.'], ['Tareas desafiantes', 1], ['Ser elegido empleado del mes', 1], ['Buenas relaciones con los compañeros', 0],
      ['Buena iluminación y ambiente', 0], ['Trabajo estable con normas claras', 0], ['Posibilidades de desarrollo de carrera', 1], ['Más responsabilidad y autonomía', 1], ['Políticas de la empresa', 0], ['Sentir que logró algo importante', 1]] },
    { u: 'u4', c: 'maslow', t: 'Maslow: ¿qué necesidad está insatisfecha?', cats: ['Fisiológicas', 'Seguridad', 'Sociales', 'Estima', 'Autorrealización'], items: [
      ['Agostina tiene resultados extraordinarios, pero no la ascienden', 3], ['Jorge es sociable, pero casi no ve a sus compañeros', 2], ['A Pedro se le vence el contrato en un mes', 1],
      ['No le alcanza el sueldo para alimentarse', 0], ['Siente que su trabajo no le permite crecer ni crear', 4], ['Nadie reconoce sus aportes', 3], ['Trabaja sin elementos de protección', 1]] },
    { u: 'u4', c: 'teoria-xy', t: 'McGregor: ¿Teoría X o Teoría Y?', cats: ['Teoría X', 'Teoría Y'], items: [
      ['"Si no los controlo, no trabajan"', 0], ['"El trabajo es tan natural como el juego"', 1], ['Decide sin consultar y castiga los errores', 0], ['Delega y fomenta la creatividad', 1],
      ['"Prefieren que les digan qué hacer"', 0], ['"Buscan responsabilidades si se los motiva"', 1]] },
    { u: 'u4', c: 'estilos-liderazgo', t: 'Estilos de liderazgo', cats: ['Autocrático', 'Democrático', 'Liberal', 'Transaccional', 'Transformacional'], items: [
      ['Toma las decisiones y no pide retroalimentación', 0], ['Busca permanentemente el apoyo de sus colaboradores', 1], ['Deja que el equipo experto decida', 2], ['Implementa sistemas de acción-recompensa', 3],
      ['Inspira a superar expectativas con una visión compartida', 4], ['Premios por cumplir metas, sanciones por no cumplirlas', 3], ['Somete las propuestas al debate del grupo', 1]] },
    { u: 'u4', c: 'com-organizacional', t: 'Flujos de comunicación', cats: ['Descendente', 'Ascendente', 'Lateral', 'Transversal', 'Externa'], items: [
      ['RRHH coloca una circular en el tablón', 0], ['El jefe de administración pide permiso a la directora general', 1], ['El jefe de almacén informa a los demás jefes de sección', 2],
      ['Un analista de marketing consulta al gerente de producción', 3, 'Distinta área y distinto nivel.'], ['El jefe de comunicación da una entrevista en TV', 4], ['Un operario envía una sugerencia a la gerencia', 1], ['La vendedora visita a un cliente', 4]] },
    { u: 'u4', c: 'big-five', t: 'Big Five: ¿qué dimensión describe?', cats: ['Extroversión', 'Afabilidad', 'Escrupulosidad', 'Estabilidad emocional', 'Apertura'], items: [
      ['Responsable, disciplinado y ordenado', 2], ['Sociable y enérgico', 0], ['Cooperativo y confiado', 1], ['Tranquilo y seguro bajo presión', 3], ['Curioso y creativo', 4], ['Cumple siempre los plazos', 2]] },
    { u: 'u5', c: 'tipos-control', t: '¿Preventivo, concurrente o de retroalimentación?', cats: ['Preventivo', 'Concurrente', 'Retroalimentación'], items: [
      ['Mantenimiento de la máquina antes de que falle', 0], ['El supervisor observa la línea de producción', 1], ['Encuesta de satisfacción después de la compra', 2], ['Revisar la materia prima al recibirla', 0],
      ['Monitoreo en tiempo real de un dashboard', 1], ['Estados contables al cierre del ejercicio', 2], ['Capacitar antes de usar un equipo nuevo', 0]] },
    { u: 'u5', c: 'niveles-control', t: 'Niveles de control', cats: ['Estratégico', 'Táctico', 'Operativo'], items: [
      ['Control de la planificación estratégica', 0], ['Control de informes de gestión', 1], ['Control de stock', 2], ['Control de materiales e insumos', 2],
      ['Control de procesos administrativos', 1], ['Evaluar si se cumple la misión a 5 años', 0], ['Revisar la puntualidad diaria de un operario', 2]] },
    { u: 'u5', c: 'proceso-control', t: '¿En qué fase del proceso de control estamos?', cats: ['Estándares', 'Medir', 'Comparar / desvío', 'Causas', 'Corrección'], items: [
      ['Definir el límite de unidades defectuosas', 0], ['Determinar las unidades producidas en la jornada', 1], ['El stock real no coincide con el del sistema', 2], ['Describir los productos fallados y sus motivos', 3],
      ['Cambiar la composición del producto', 4], ['Un grupo entra 20 minutos tarde cada día', 2], ['Meta: 2% de defectuosos como máximo', 0]] },
    { u: 'u5', c: 'canales-control', t: 'Canales de comunicación para el control', cats: ['Contacto personal', 'Unidades especializadas', 'Jerárquico', 'Informal', 'Funcional'], items: [
      ['Visita sorpresa del gerente a la planta', 0], ['Informe de auditoría interna', 1], ['El jefe recibe las novedades de sus subordinados', 2], ['Un comentario de pasillo anticipa un conflicto', 3], ['Contaduría procesa y envía información de costos', 4]] }
  ]
});
})();
