import type { Highlight, Role } from '@terrazzo/portfolio'

/** Shown under the Journey page title. */
export const FOCUS_AREAS =
  'IT product ownership & edge platforms, cloud (GCP) & DevOps, mechanical engineering foundations, and competitive team sports.'

/** Newest first. Roles at the same company are grouped on the Journey page. */
export const ROLES: Role[] = [
  {
    company: 'BSH',
    companyUrl: 'https://www.bsh-group.com/',
    title: 'IT Product Owner',
    start: '2024-10',
    type: 'Full-time',
    summary:
      "Product Owner of the Field Platform Edge Service within the global 'Field Platform' team, combining product leadership with deep technical expertise.",
    sections: [
      {
        title: 'Product & Architecture',
        items: [
          'Leading the evolution of a microservices-based software platform that bridges the physical shop floor with the digital enterprise, automating and digitizing daily manufacturing workflows through industrial hardware.',
          'Steering end-to-end solution and system architecture alongside enterprise network integrations.',
        ],
      },
      {
        title: 'Product Ownership',
        items: [
          'The visible face of the product: presenting, shaping roadmaps and aligning stakeholders and teams around a shared direction.',
          'Setting the course through well-kept documentation and a living backlog, with Jira as the compass for tickets and priorities.',
          'Fighting over costs: finding savings and restructuring where it makes sense.',
        ],
      },
      {
        title: 'Cloud, DevOps & AI',
        items: [
          'Working in both worlds: the classic on-premise stack and infrastructure of large multinationals, and the cloud where more and more services and consumption now live.',
          'Bridging the two day to day: looking for improvements, new paths and new technologies to adopt, and applying DevOps practices across platform services.',
          'Actively exploring and integrating modern AI workflows into daily engineering and product operations.',
        ],
      },
    ],
    skills: [
      'Product Ownership',
      'Microservices',
      'GCP',
      'Kubernetes',
      'Rancher',
      'DevOps',
      'CI/CD',
      'AI Workflows',
      'Jira',
      'Confluence',
    ],
  },
  {
    company: 'BSH',
    companyUrl: 'https://www.bsh-group.com/',
    title: 'IT-Technician, Software Engineer',
    start: '2022-01',
    end: '2024-10',
    type: 'Full-time',
    summary:
      "Internal role in the global 'Production & Logistics Technology' team, covering industrial devices, Auto-ID and labelling, with the day-to-day weight on the first two.",
    sections: [
      {
        title: 'Industrial Devices',
        items: [
          'Testing, certification and rollout of industrial Android devices: handhelds, forklift terminals and more.',
          'Worldwide day-to-day management through EMM.',
          'Velocity (industrial browser) profiles, TE and web, with scripting to add some intelligence.',
          'Integration with scanners and wearables such as ProGlove.',
        ],
      },
      {
        title: 'Auto-ID',
        items: [
          'Automation solutions built on RFID and cameras: microservices that capture, process and route data between systems.',
          'Web apps to visualize and play with that data.',
          'Plant implementations and day-to-day support and DevOps operations.',
        ],
      },
      {
        title: 'Global Projects & Mentoring',
        items: [
          'Supported the international migrations to SAP S/4HANA for Devices, Auto-ID and Labelling, with on-site work in Spain, Germany, Poland, Turkey, the USA and China.',
          'Learned how big enterprises are built: on-premise servers, Active Directory and Windows systems.',
          'Mentored 3 university students through their final degree projects.',
        ],
      },
    ],
    skills: [
      'Android',
      'EMM',
      'Velocity',
      'RFID',
      'Microservices',
      'C#',
      '.NET',
      'Python',
      'SQL',
      'Active Directory',
      'SAP S/4HANA',
      'CI/CD',
      'Scrum',
    ],
  },
  {
    company: 'Tigloo',
    companyUrl: 'https://www.tigloo.es/',
    title: 'IT-Technician, Software Engineer (for BSH)',
    start: '2021-04',
    end: '2021-12',
    type: 'Full-time',
    summary:
      "External consultant for BSH Hausgeräte in the global 'Competence Center Technology' team, focused on industrial devices, auto-ID technologies, and industrial printing and labelling.",
    sections: [
      {
        title: 'Automation & Commissioning',
        items: [
          'Developed software and web applications within a CI/CD environment for a global auto-identification automation platform.',
          'Managed industrial device deployments and supported international on-site travel to manufacturing plants for rollouts, commissioning, and migrations.',
        ],
      },
    ],
    skills: [
      'C#',
      'JavaScript',
      'SQL',
      'Auto-ID',
      'CI/CD',
      'Industrial Hardware',
    ],
  },
  {
    company: 'BSH',
    companyUrl: 'https://www.bsh-group.com/',
    title: 'Scholarship / Intern',
    start: '2020-02',
    end: '2021-03',
    type: 'Internship',
    summary:
      "Completed my internship and Bachelor's Thesis developing an end-to-end RFID vehicle traceability solution while joining the global 'Competence Center Technology' team.",
    sections: [
      {
        title: "Bachelor's Thesis & Hardware Certification",
        items: [
          'Engineered a .NET data-capture middleware deployed on Windows Servers, designed a SQL Server database, built Power BI analytical reports, and developed a management web application for end users.',
          'Tested, certified, and maintained standard industrial hardware company-wide across enterprise Android, Windows, and Linux systems.',
        ],
      },
    ],
    skills: [
      '.NET',
      'C#',
      'SQL Server',
      'Power BI',
      'RFID',
      'Android',
      'Windows Server',
      'Linux',
    ],
  },
  {
    company: 'CBL Logistica',
    companyUrl: 'https://www.cbl-logistica.com/',
    title: 'Warehouse Employee',
    start: '2018-03',
    end: '2020-01',
    type: 'Part-time',
    summary:
      'Warehouse operations and logistics support, balanced alongside university studies in Mechanical Engineering.',
    sections: [
      {
        title: 'Operations',
        items: [
          'Handled truck loading and unloading, goods reception and storage, inventory management, delivery route preparation, and customer service.',
        ],
      },
    ],
    skills: ['Logistics', 'Inventory Management', 'Operations'],
  },
]

export const HIGHLIGHTS: Highlight[] = [
  {
    title: 'Field Platform Edge Service',
    context: 'BSH · Field Platform',
    problem:
      'Physical shop-floor hardware and daily manufacturing workflows needed a unified, scalable bridge into enterprise digital systems.',
    approach:
      'Steered the evolution of a microservices-based edge platform covering end-to-end solution architecture, enterprise network integrations, GCP cloud adoption, and DevOps practices.',
    result:
      'Automated and digitized daily manufacturing workflows across plants while establishing a foundation for modern AI workflows in daily operations.',
    stack: [
      'Microservices',
      'GCP',
      'Kubernetes',
      'Rancher',
      'DevOps',
      'AI Workflows',
    ],
  },
  {
    title: 'SAP S/4HANA Industrial Device & Printing Tracks',
    context: 'BSH · Production & Logistics Technology',
    problem:
      'Enterprise migrations from SAP to SAP S/4HANA required uninterrupted continuity across auto-ID hardware, labelling, and industrial printing on active plant lines.',
    approach:
      'Certified and staged industrial devices via EMM, maintained CI/CD-backed software and web applications, and supported international on-site commissioning.',
    result:
      'Delivered reliable hardware, printing, and auto-ID rollouts across manufacturing plants during SAP S/4HANA migration tracks.',
    stack: ['SAP S/4HANA', 'EMM', 'Auto-ID', 'CI/CD', 'Jenkins'],
  },
  {
    title: 'End-to-End RFID Vehicle Traceability',
    context: "BSH · Bachelor's Thesis",
    problem:
      'Vehicle tracking required automated RFID capture, structured persistence, an operational interface, and analytical visibility in a single system.',
    approach:
      'Built a .NET data-capture middleware on Windows Servers backed by a SQL Server database, a management web application, and Power BI analytical reports.',
    result:
      'Delivered a complete traceability pipeline from physical RFID reads to daily operations management and reporting.',
    stack: ['.NET', 'C#', 'SQL Server', 'Power BI', 'RFID', 'Windows Server'],
  },
]

export const EDUCATION: Role[] = [
  {
    company: 'Universidad Publica de Navarra (UPNA)',
    companyUrl: 'https://www.unavarra.es/portada',
    title: 'Specialization Diploma in Professional Transversal Competencies',
    start: '2025-01',
    end: '2025-12',
    period: 'University · Specific Title',
    summary:
      'Specialization program focused on leadership, teamwork, effective communication, and transversal professional competencies.',
    skills: ['Leadership', 'Teamwork', 'Communication'],
  },
  {
    company: 'Universidad Publica de Navarra (UPNA)',
    companyUrl: 'https://www.unavarra.es/portada',
    title: 'Mechanical Engineering',
    start: '2016-09',
    end: '2021-03',
    period: 'University · ETSIIIT',
    summary:
      'Strong technical foundation in engineering, systems, and structured problem solving.',
    skills: ['AutoCAD', 'SolidWorks', 'MATLAB', 'Ansys', 'CYPE', 'Minitab'],
  },
  {
    company: 'IES Zizur BHI',
    companyUrl: 'https://ieszizurbhi.educacion.navarra.es/web/',
    title: 'High School Degree and Bachelor',
    start: '2010-09',
    end: '2016-06',
    period: 'High School',
    type: 'Technology',
    summary:
      'Technology area, with a focus on scientific and technical disciplines.',
  },
  {
    company: 'Erreniega IP',
    companyUrl: 'https://erreniegaip.educacion.navarra.es/web/es/',
    title: 'Primary School',
    start: '2001-09',
    end: '2010-06',
    period: 'Primary School',
    summary: 'First academic foundations and early learning path.',
  },
]

export const SPORTS_CAREER: Role[] = [
  {
    company: 'Ardoi FS',
    companyUrl: 'https://twitter.com/ardoifutbol?s=20',
    title: '1st Team — 3ª RFEF Futsal',
    start: '2023-09',
    type: 'Futsal',
    summary:
      'Competing in the Spanish national third division (3ª RFEF Futsal), also serving as team captain.',
    skills: ['Team Captain', '3ª RFEF Futsal', 'Leadership'],
  },
  {
    company: 'CF Ardoi',
    companyUrl: 'https://twitter.com/ardoifutbol?s=20',
    title: '1st Team — 3ª RFEF',
    start: '2022-08',
    end: '2023-06',
    type: 'Football',
    summary:
      'Competed at 3rd RFEF level and continued building leadership, discipline, and high-performance habits.',
  },
  {
    company: 'CF Ardoi',
    companyUrl: 'https://twitter.com/ardoifutbol?s=20',
    title: '1st Team — 2ª RFEF',
    start: '2021-08',
    end: '2022-06',
    type: 'Football',
    summary:
      'Season in 2nd RFEF structure, combining competitive football with professional development.',
    skills: ['2ª RFEF', 'High Performance'],
  },
  {
    company: 'CF Ardoi',
    companyUrl: 'https://twitter.com/ardoifutbol?s=20',
    title: '1st Team — 3ª División',
    start: '2016-08',
    end: '2021-06',
    type: 'Football',
    summary:
      'Long-term progression through competitive categories, focused on consistency and team impact.',
  },
  {
    company: 'CF Ardoi',
    companyUrl: 'https://twitter.com/ardoifutbol?s=20',
    title: 'Youth Academy (Base)',
    start: '2003-09',
    end: '2016-06',
    type: 'Football',
    summary:
      'Youth academy development years, building technical and tactical fundamentals.',
  },
  {
    company: 'Ardoi Pilota Elkartea',
    companyUrl: 'https://www.facebook.com/profile.php?id=100075420652664',
    title: 'Esku Pilota',
    start: '2002-09',
    end: '2017-06',
    type: 'Basque Handball',
    summary:
      'Parallel sport path in Basque handball, reinforcing coordination, discipline, and competitive mindset.',
  },
]

export const SPORTS_ROLES: Role[] = [
  {
    company: 'CF Ardoi',
    companyUrl: 'https://twitter.com/ardoifutbol?s=20',
    title: 'Member of Board of Management',
    start: '2025-01',
    type: 'Club Governance',
    summary:
      "Member of the club's Board of Management, representing the Futsal section.",
  },
  {
    company: 'CF Ardoi',
    companyUrl: 'https://twitter.com/ardoifutbol?s=20',
    title: 'Kids Sport Campus Monitor',
    start: '2019-06',
    end: '2019-08',
    period: '2019',
    type: 'Coaching',
    summary:
      'Supported training sessions and dynamic activities for children in sports campus environments.',
  },
  {
    company: 'Ardoi Pilota Elkartea',
    companyUrl: 'https://www.facebook.com/profile.php?id=100075420652664',
    title: 'Kids Sport Campus Monitor',
    start: '2011-06',
    end: '2018-08',
    type: 'Coaching',
    summary:
      'Managed activities, groups, and sports logistics in youth campus programs.',
  },
]
