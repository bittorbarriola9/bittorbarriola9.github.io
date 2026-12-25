/**
 * CV-only wording. The Journey data is written for the web and is too long
 * for a one-page CV, so each role gets a short set of highlights here, in both
 * languages. Keys are `company|start` of the role in src/data/journey.ts.
 * `buildCv` fails when a role is missing, so a new role cannot ship without
 * its CV text.
 */

export type RoleText = {
  /** Overrides the Journey title in this language. */
  title?: string
  highlights?: string[]
}

export const EN: Record<string, RoleText> = {
  'BSH|2024-10': {
    highlights: [
      'Lead a microservices platform that bridges the shop floor with the digital enterprise, automating and digitizing daily manufacturing workflows through industrial hardware.',
      'The visible face of the product: roadmap, backlog and stakeholder alignment, plus end-to-end solution and system architecture, enterprise network integrations and cost savings.',
      'Work across on-premise infrastructure and the cloud (GCP, Kubernetes, Rancher), applying DevOps practices and integrating modern AI workflows into engineering and product operations.',
    ],
  },
  'BSH|2022-01': {
    highlights: [
      'Tested, certified and rolled out industrial Android devices worldwide (handhelds, forklift terminals), managed through EMM, with Velocity profiles and scanner and ProGlove integrations.',
      'Built Auto-ID automation on RFID and cameras: microservices that capture, process and route data, web apps to visualize it, plant implementations and DevOps support.',
      'Supported the SAP S/4HANA migrations with on-site work in Spain, Germany, Poland, Turkey, the USA and China, and mentored 3 university students on their final degree projects.',
    ],
  },
  'Tigloo|2021-04': {
    highlights: [
      'External consultant for BSH: developed software and web apps in a CI/CD environment for a global auto-identification platform, and handled device rollouts, commissioning and migrations at plants abroad.',
    ],
  },
  'BSH|2020-02': {
    highlights: [
      "Bachelor's Thesis: an end-to-end RFID vehicle traceability solution with a .NET middleware on Windows Server, a SQL Server database, Power BI reports and a management web app. Also tested and certified industrial hardware (Android, Windows, Linux).",
    ],
  },
  'CBL Logistica|2018-03': {
    highlights: [
      'Warehouse operations and logistics support (loading, inventory, delivery preparation) alongside my Mechanical Engineering studies.',
    ],
  },

  'Universidad Pública de Navarra (UPNA)|2025-01': {},
  'Universidad Pública de Navarra (UPNA)|2016-09': {},
  'IES Zizur BHI|2010-09': {},

  'Ardoi FS|2023-09': { title: 'Team Captain, 1st Team 3ª RFEF Futsal' },
  'CF Ardoi|2025-01': {
    title: 'Board of Management Member (Futsal section)',
  },
}

export const ES: Record<string, RoleText> = {
  'BSH|2024-10': {
    title: 'IT Product Owner',
    highlights: [
      'Lidero una plataforma de microservicios que conecta la planta de producción con la empresa digital, automatizando y digitalizando los flujos diarios de fabricación mediante hardware industrial.',
      'Cara visible del producto: roadmap, backlog y alineación de stakeholders, además de la arquitectura de solución y de sistema, las integraciones de red corporativa y el ahorro de costes.',
      'Trabajo entre la infraestructura on-premise y la nube (GCP, Kubernetes, Rancher), aplicando prácticas DevOps e integrando flujos modernos con IA en la ingeniería y la operativa de producto.',
    ],
  },
  'BSH|2022-01': {
    title: 'IT-Technician, Software Engineer',
    highlights: [
      'Pruebas, certificación y despliegue mundial de dispositivos Android industriales (terminales de mano y de carretilla), gestionados con EMM, con perfiles de Velocity e integración de escáneres y ProGlove.',
      'Automatización Auto-ID con RFID y cámaras: microservicios que capturan, procesan y enrutan datos, aplicaciones web para visualizarlos, implantaciones en planta y soporte DevOps.',
      'Apoyo a las migraciones a SAP S/4HANA con trabajo presencial en España, Alemania, Polonia, Turquía, EE. UU. y China, y mentoría de 3 estudiantes universitarios en sus trabajos de fin de grado.',
    ],
  },
  'Tigloo|2021-04': {
    title: 'IT-Technician, Software Engineer (para BSH)',
    highlights: [
      'Consultor externo para BSH: desarrollo de software y aplicaciones web en un entorno CI/CD para una plataforma global de auto-identificación, y gestión de despliegues, puestas en marcha y migraciones en plantas en el extranjero.',
    ],
  },
  'BSH|2020-02': {
    title: 'Becario / Prácticas',
    highlights: [
      'Trabajo Fin de Grado: solución integral de trazabilidad de vehículos por RFID con un middleware .NET en Windows Server, base de datos SQL Server, informes en Power BI y una aplicación web de gestión. También pruebas y certificación de hardware industrial (Android, Windows, Linux).',
    ],
  },
  'CBL Logistica|2018-03': {
    title: 'Mozo de almacén',
    highlights: [
      'Operaciones de almacén y apoyo logístico (carga, inventario, preparación de repartos) compaginado con los estudios de Ingeniería Mecánica.',
    ],
  },

  'Universidad Pública de Navarra (UPNA)|2025-01': {
    title:
      'Diploma de Especialización en Competencias Profesionales Transversales',
  },
  'Universidad Pública de Navarra (UPNA)|2016-09': {
    title: 'Ingeniería Mecánica',
  },
  'IES Zizur BHI|2010-09': { title: 'ESO y Bachillerato' },

  'Ardoi FS|2023-09': {
    title: 'Capitán del primer equipo, 3ª RFEF Fútbol Sala',
  },
  'CF Ardoi|2025-01': {
    title: 'Miembro de la Junta Directiva (sección de fútbol sala)',
  },
}

type Both<T> = { en: T; es: T }

/** Sports that are not in the Journey data, printed after the club roles. */
export const SPORTS_EXTRA: Both<string[]> = {
  en: [
    'Amateur leagues: Futsal and Football 7',
    'Padel: federated player, and my favourite hobby',
  ],
  es: [
    'Ligas amateur: Fútbol sala y Fútbol 7',
    'Pádel: jugador federado y mi gran hobby',
  ],
}

/** A chip: the same text in both languages, or one text per language. */
type Skill = string | Both<string>

/**
 * Curated skills for the CV, in print order. Pick what matters most for the
 * roles you want to be found for; the website lists far more. Group labels
 * stay short: they share a narrow column with the chips.
 */
export const SKILLS: { label: Both<string>; items: Skill[] }[] = [
  {
    label: { en: 'Product & Agile', es: 'Producto y Agile' },
    items: [
      'Product Ownership',
      'Agile',
      'Jira / Confluence',
      'Roadmap',
      'Stakeholders',
    ],
  },
  {
    label: { en: 'Cloud & DevOps', es: 'Cloud y DevOps' },
    items: [
      { en: 'Microservices', es: 'Microservicios' },
      'Kubernetes',
      'Rancher',
      'GCP',
      'Azure',
      'Git / GitHub Actions',
      'Jenkins',
      'Artifactory',
      'Elasticsearch',
      'Grafana',
    ],
  },
  {
    label: { en: 'Programming & Data', es: 'Programación' },
    items: [
      'Python',
      'SQL',
      'PowerShell',
      'HTML/CSS/JS',
      'Power BI / Power Platform',
    ],
  },
  {
    label: { en: 'Enterprise IT', es: 'IT corporativo' },
    items: [
      {
        en: 'Solution & system architecture',
        es: 'Arquitectura de soluciones y sistemas',
      },
      { en: 'On-premise infrastructure', es: 'Infraestructura on-premise' },
      { en: 'Enterprise networks', es: 'Redes corporativas' },
      'Windows Server',
      'Active Directory',
      'Linux / macOS',
    ],
  },
  {
    label: { en: 'Industrial IT/OT', es: 'IT/OT industrial' },
    items: ['Auto-ID / RFID', 'Industrial Android', 'EMM (SOTI MobiControl)'],
  },
  {
    label: { en: 'AI', es: 'IA' },
    items: [
      { en: 'Models', es: 'Modelos' },
      { en: 'Agents', es: 'Agentes' },
      'Skills',
      'Harnesses',
      { en: 'Daily power user', es: 'Power user diario' },
    ],
  },
  {
    label: { en: 'Languages', es: 'Idiomas' },
    items: [
      { en: 'Spanish (native)', es: 'Español (nativo)' },
      { en: 'Basque (native)', es: 'Euskera (nativo)' },
      { en: 'English', es: 'Inglés' },
    ],
  },
]
