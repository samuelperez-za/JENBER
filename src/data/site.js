import {
  Archive,
  BriefcaseBusiness,
  Building2,
  Camera,
  ClipboardList,
  Eye,
  GraduationCap,
  Handshake,
  HardHat,
  HeartHandshake,
  Landmark,
  Layers3,
  Network,
  Package,
  PawPrint,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Truck,
} from 'lucide-react';

const contactEmail = 'jenbergestionpublicainteligent@gmail.com';

export const site = {
  company: 'JENBER Gestión Pública Inteligente SAS',
  shortName: 'JENBER',
  nit: '902069878-9',
  email: contactEmail,
  // FormSubmit entrega el formulario directamente al correo, sin servidor.
  // Requiere una activación única desde la bandeja de destino.
  formEndpoint: `https://formsubmit.co/ajax/${contactEmail}`,
  address: 'Barrio La Castilla · Calle 52 número 11 - 38',
  addressLine1: 'Barrio La Castilla',
  addressLine2: 'Calle 52 número 11 - 38',
  representative: 'Yenifer Osorio Gutiérrez',
  representativeId: 'C.C. 1.096.034.847',
  tagline: 'Gestión Pública Inteligente SAS',
};

export const navItems = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'firma', label: 'La firma' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'metodo', label: 'Método' },
  { id: 'sst', label: 'SG-SST' },
  { id: 'compromiso', label: 'Compromiso' },
  { id: 'contacto', label: 'Contacto' },
];

export const expertise = [
  'Gestión pública',
  'Contratación estatal',
  'Revisoría fiscal',
  'Auditoría',
  'Gestión financiera',
];

export const pillars = [
  {
    title: 'Fortalecimiento institucional',
    text: 'Optimizamos procesos, planeación y estructura para que las entidades operen con eficiencia.',
  },
  {
    title: 'Cumplimiento normativo',
    text: 'Aseguramos la aplicación del marco regulatorio en cada contrato, proceso y decisión.',
  },
  {
    title: 'Reducción de riesgos',
    text: 'Identificamos y mitigamos riesgos administrativos, financieros y legales antes de que impacten.',
  },
  {
    title: 'Transparencia y buen gobierno',
    text: 'Promovemos prácticas éticas, confidenciales y orientadas a resultados sostenibles.',
  },
];

export const services = [
  {
    id: 'gestion-publica',
    title: 'Gestión pública y contratación estatal',
    summary:
      'Contratación estatal, revisoría fiscal, auditoría y gestión financiera, con dominio de las plataformas del Estado.',
    icon: Landmark,
    formValue: 'Gestión pública y contratación estatal',
    items: [
      'Asesoría en gestión pública y planeación estratégica',
      'Contratación estatal: SECOP I, SECOP II y SIA OBSERVA',
      'Revisoría fiscal',
      'Auditoría y control interno',
      'Gestión financiera',
      'Cumplimiento normativo y control institucional',
    ],
  },
  {
    id: 'profesionales',
    title: 'Servicios profesionales',
    summary:
      'Respaldo jurídico, contable y administrativo para decidir con criterio y cumplir la normativa.',
    icon: BriefcaseBusiness,
    formValue: 'Servicios profesionales',
    items: [
      'Asesoría jurídica',
      'Asesoría contable',
      'Asesoría administrativa',
      'Consultoría en formulación y ejecución de proyectos',
    ],
  },
  {
    id: 'documental',
    title: 'Gestión documental y archivo',
    summary:
      'Organización, digitalización y estructuración de la información institucional con estándares archivísticos.',
    icon: Archive,
    formValue: 'Gestión documental y archivo',
    items: [
      'Organización documental',
      'Digitalización de documentos',
      'Elaboración e implementación de Tablas de Retención Documental (TRD)',
      'Elaboración de instrumentos archivísticos',
      'Inventarios documentales',
      'Foliación, clasificación y depuración de archivos',
      'Capacitación y talleres en gestión documental y archivo',
    ],
  },
  {
    id: 'capacitacion',
    title: 'Capacitación',
    summary:
      'Programas empresariales e institucionales y talleres culturales, artísticos y administrativos.',
    icon: GraduationCap,
    formValue: 'Capacitación',
    items: [
      'Capacitaciones empresariales e institucionales',
      'Talleres culturales, artísticos y administrativos',
    ],
  },
  {
    id: 'eventos',
    title: 'Servicios para eventos',
    summary:
      'Logística, producción, sonido, pantallas LED, mobiliario y talento artístico para eventos memorables.',
    icon: Sparkles,
    formValue: 'Servicios para eventos',
    items: [
      'Organización y logística de eventos',
      'Suministro de refrigerios',
      'Estaciones de café',
      'Alquiler de sonido',
      'Alquiler de pantallas LED y equipos audiovisuales',
      'Alquiler de mobiliario para eventos',
      'Alquiler de trajes típicos',
      'Presentaciones artísticas y culturales',
      'Servicio de intérpretes en lengua de señas colombiana',
    ],
  },
  {
    id: 'obras',
    title: 'Obras e infraestructura',
    summary:
      'Obra civil, mantenimiento y adecuación de infraestructura, con interventoría para el control.',
    icon: Building2,
    formValue: 'Obras e infraestructura',
    items: [
      'Construcción de obras civiles',
      'Interventoría de obras',
      'Mantenimiento y adecuación de infraestructura',
    ],
  },
  {
    id: 'suministros',
    title: 'Suministros',
    summary:
      'Dotaciones, equipos, papelería y materiales con calidad garantizada y entrega oportuna.',
    icon: Package,
    formValue: 'Suministros',
    items: [
      'Suministro de dotaciones para entidades públicas, privadas e institucionales',
      'Suministro de elementos de oficina y papelería',
      'Suministro de equipos y materiales requeridos para proyectos',
    ],
  },
  {
    id: 'transporte',
    title: 'Transporte',
    summary:
      'Alquiler de vehículos y transporte de personal y logística, con seguridad y puntualidad.',
    icon: Truck,
    formValue: 'Transporte',
    items: ['Alquiler de vehículos', 'Servicio de transporte de personal y logística'],
  },
  {
    id: 'fotografia',
    title: 'Fotografía y video',
    summary:
      'Fotografía digital profesional y cobertura audiovisual para eventos sociales y corporativos.',
    icon: Camera,
    formValue: 'Fotografía y video',
    items: [
      'Fotografía digital profesional',
      'Cubrimiento de eventos sociales',
      'Cobertura profesional en video',
    ],
  },
];

export const methodSteps = [
  {
    title: 'Diagnóstico',
    text: 'Escuchamos, revisamos el contexto normativo y detectamos brechas, riesgos y oportunidades.',
    icon: Search,
  },
  {
    title: 'Formulación',
    text: 'Traducimos los hallazgos en un plan de trabajo con entregables, responsables e indicadores.',
    icon: ClipboardList,
  },
  {
    title: 'Ejecución',
    text: 'Implementamos con un equipo interdisciplinario, control de calidad y documentación trazable.',
    icon: Layers3,
  },
  {
    title: 'Seguimiento',
    text: 'Medimos resultados, ajustamos el rumbo y acompañamos la mejora continua.',
    icon: TrendingUp,
  },
];

export const sstRoles = [
  {
    id: 'profesional',
    tab: 'Profesional SG-SST',
    title: 'Profesional en Seguridad y Salud en el Trabajo (SG-SST)',
    lead: 'Diseñamos, implementamos y sostenemos el Sistema de Gestión de Seguridad y Salud en el Trabajo, con enfoque preventivo y cumplimiento de la normatividad colombiana.',
    icon: ShieldCheck,
    formValue: 'Seguridad y Salud en el Trabajo (SG-SST)',
    items: [
      'Diseñar, implementar, mantener y mejorar el Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST).',
      'Identificar peligros, evaluar y valorar riesgos, estableciendo los respectivos controles.',
      'Elaborar y actualizar la matriz de identificación de peligros y valoración de riesgos (IPVR).',
      'Diseñar e implementar programas de prevención y promoción de la salud.',
      'Elaborar, actualizar y divulgar procedimientos seguros de trabajo.',
      'Realizar inspecciones planeadas de seguridad en instalaciones, equipos, herramientas y vehículos.',
      'Investigar accidentes e incidentes de trabajo conforme a la normatividad vigente.',
      'Elaborar informes técnicos y planes de acción derivados de investigaciones e inspecciones.',
      'Realizar seguimiento al cumplimiento de las acciones correctivas, preventivas y de mejora.',
      'Coordinar y ejecutar capacitaciones, inducciones y reinducciones en SST.',
      'Gestionar los indicadores del SG-SST y presentar informes a la alta dirección.',
      'Coordinar actividades con la ARL y entidades externas.',
      'Realizar seguimiento a recomendaciones médicas y restricciones laborales.',
      'Participar en auditorías internas y externas del SG-SST.',
      'Coordinar el funcionamiento del COPASST y del Comité de Convivencia Laboral.',
      'Elaborar y actualizar el Plan de Emergencias.',
      'Coordinar simulacros de evacuación y atención de emergencias.',
      'Supervisar el cumplimiento de la normatividad legal aplicable en SST.',
      'Gestionar los elementos de protección personal (EPP), verificando su selección, entrega y uso adecuado.',
      'Elaborar permisos de trabajo de alto riesgo.',
      'Supervisar contratistas en materia de seguridad y salud en el trabajo.',
      'Realizar inspecciones locativas y de condiciones de seguridad.',
      'Implementar campañas de promoción de estilos de vida saludables.',
    ],
  },
  {
    id: 'alturas',
    tab: 'Trabajo en alturas',
    title: 'Entrenador de Trabajo Seguro en Alturas',
    lead: 'Formamos y acompañamos técnicamente al personal que ejecuta trabajos en alturas, bajo estándares de seguridad y normatividad vigente.',
    icon: HardHat,
    formValue: 'Trabajo seguro en alturas',
    items: [
      'Planificar, organizar y desarrollar procesos de formación en trabajo seguro en alturas.',
      'Capacitar trabajadores de acuerdo con la normatividad vigente.',
      'Evaluar conocimientos teóricos y prácticos de los participantes.',
      'Diseñar materiales didácticos y guías de entrenamiento.',
      'Verificar el estado y la certificación de equipos para trabajo en alturas.',
      'Inspeccionar arneses, eslingas, conectores, líneas de vida, anclajes y demás equipos.',
      'Supervisar las prácticas de entrenamiento.',
      'Promover la cultura de prevención durante los trabajos en alturas.',
      'Actualizar los contenidos de capacitación según los cambios normativos.',
      'Mantener registros de asistencia, evaluaciones y certificaciones.',
      'Verificar el cumplimiento de los procedimientos de trabajo seguro.',
      'Participar en la investigación de incidentes y accidentes relacionados con trabajo en alturas.',
      'Asesorar a la empresa en la implementación del Programa de Prevención y Protección contra Caídas.',
    ],
  },
  {
    id: 'admin-confinados',
    tab: 'Adm. espacios confinados',
    title: 'Administrador del Programa de Espacios Confinados',
    lead: 'Administramos el programa de gestión para trabajo en espacios confinados: identificación, permisos, monitoreo atmosférico y planes de rescate.',
    icon: Settings2,
    formValue: 'Espacios confinados',
    items: [
      'Diseñar, implementar y administrar el Programa de Gestión para Trabajo en Espacios Confinados.',
      'Identificar y clasificar los espacios confinados de la organización.',
      'Elaborar y actualizar el inventario de espacios confinados.',
      'Establecer procedimientos seguros de ingreso.',
      'Verificar el cumplimiento de la normatividad vigente.',
      'Coordinar la emisión de permisos de ingreso.',
      'Garantizar la disponibilidad de equipos de monitoreo atmosférico.',
      'Coordinar el mantenimiento y calibración de detectores de gases.',
      'Definir los controles administrativos y de ingeniería.',
      'Coordinar los planes de rescate para espacios confinados.',
      'Gestionar la capacitación y entrenamiento del personal autorizado.',
      'Verificar la disponibilidad de equipos de rescate.',
      'Coordinar simulacros de rescate en espacios confinados.',
      'Mantener actualizada la documentación técnica del programa.',
    ],
  },
  {
    id: 'sup-confinados',
    tab: 'Sup. espacios confinados',
    title: 'Supervisor para Trabajo en Espacios Confinados',
    lead: 'Supervisamos en sitio las operaciones en espacios confinados, verificando condiciones, permisos y protocolos antes y durante el ingreso.',
    icon: Eye,
    formValue: 'Espacios confinados',
    items: [
      'Verificar las condiciones de seguridad antes del ingreso.',
      'Confirmar la ejecución del análisis de riesgos previo a la actividad.',
      'Revisar y autorizar el permiso de trabajo.',
      'Verificar el aislamiento de energías peligrosas (LOTO).',
      'Supervisar el monitoreo continuo de la atmósfera.',
      'Verificar el uso correcto de los elementos de protección personal.',
      'Confirmar la disponibilidad de equipos de comunicación y rescate.',
      'Controlar el ingreso y salida del personal autorizado.',
      'Suspender las actividades cuando se identifiquen condiciones inseguras.',
      'Mantener comunicación permanente con el vigía y los trabajadores.',
      'Verificar el cumplimiento de los procedimientos establecidos.',
      'Documentar novedades y hallazgos durante la supervisión.',
      'Reportar incidentes, actos y condiciones inseguras.',
      'Participar en simulacros y atención de emergencias.',
      'Realizar inspecciones periódicas a los equipos utilizados.',
      'Garantizar el cierre adecuado de los permisos de trabajo al finalizar las actividades.',
    ],
  },
  {
    id: 'transversal',
    tab: 'Transversales',
    title: 'Otras responsabilidades transversales',
    lead: 'Responsabilidades que acompañan todas nuestras líneas de trabajo en seguridad y salud en el trabajo.',
    icon: Network,
    formValue: 'Seguridad y Salud en el Trabajo (SG-SST)',
    items: [
      'Asesorar a la dirección en el cumplimiento de la legislación en SST.',
      'Promover la cultura del autocuidado y la prevención.',
      'Elaborar informes técnicos y gerenciales.',
      'Gestionar evidencias documentales para auditorías.',
      'Coordinar actividades con contratistas y proveedores.',
      'Realizar seguimiento a los planes de mejoramiento.',
      'Apoyar procesos de certificación y cumplimiento de estándares legales.',
      'Participar en reuniones técnicas y comités relacionados con la seguridad y salud en el trabajo.',
      'Liderar campañas de prevención de accidentes y enfermedades laborales.',
      'Fomentar el mejoramiento continuo del desempeño en seguridad y salud en el trabajo.',
    ],
  },
];

export const socialActions = [
  {
    title: 'Bienestar animal',
    text: 'Alimentos, medicamentos e insumos para todo tipo de animales.',
    icon: PawPrint,
  },
  {
    title: 'Campañas de responsabilidad social',
    text: 'Iniciativas enfocadas en la protección y el respeto por los animales.',
    icon: HeartHandshake,
  },
  {
    title: 'Alianzas y convenios',
    text: 'Convenios con fundaciones y empresas para beneficiar animales en condición de abandono.',
    icon: Handshake,
  },
];

export const marqueeItems = [
  'SECOP I',
  'SECOP II',
  'SIA OBSERVA',
  'Tienda Virtual del Estado',
  'Contratación estatal',
  'SG-SST',
  'Gestión documental',
  'Interventoría',
  'Eventos institucionales',
  'Capacitación',
];

export const serviceOptions = [
  ...services.map((service) => service.title),
  'Seguridad y Salud en el Trabajo (SG-SST)',
  'Trabajo seguro en alturas',
  'Espacios confinados',
  'Otro',
];
