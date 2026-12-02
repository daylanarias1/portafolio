/**
 * Estructura del contenido: lo que NO cambia entre idiomas.
 * Los textos traducibles viven en src/i18n/ y se referencian por su clave.
 */

/* ───────── Stack técnico ───────── */
export const skillGroups = [
  {
    id: 'front',
    items: [
      ['React', 85],
      ['Blazor', 82],
      ['Angular', 75],
      ['HTML y CSS', 90],
      ['JavaScript / TypeScript', 82],
    ],
  },
  {
    id: 'back',
    items: [
      ['.NET / C#', 90],
      ['SQL Server', 86],
      ['APIs REST', 88],
      ['Java', 72],
      ['MySQL y MongoDB', 75],
    ],
  },
  {
    id: 'tools',
    items: [
      ['React Native', 82],
      ['Flutter', 72],
      ['Docker', 72],
      ['AWS y Azure', 70],
      ['Git, Jira y Scrum', 85],
    ],
  },
] as const satisfies ReadonlyArray<{
  id: string;
  items: ReadonlyArray<readonly [string, number]>;
}>;

export const skillIcons: Record<string, string> = {
  front: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  back: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  tools: '<rect x="7" y="2" width="10" height="20" rx="3"/><path d="M11 18.5h2"/>',
};

/* ───────── Servicios ───────── */
export const services = [
  {
    key: 'sv1',
    color: 'var(--blue-2)',
    icon: '<rect x="2" y="3" width="20" height="15" rx="2"/><path d="M8 21h8M12 18v3M2 8h20"/>',
  },
  {
    key: 'sv2',
    color: 'var(--violet)',
    icon: '<path d="M8 5 2 12l6 7M16 5l6 7-6 7M14 3l-4 18"/>',
  },
  {
    key: 'sv3',
    color: 'var(--mint)',
    icon: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18.5h2"/>',
  },
  {
    key: 'sv4',
    color: 'var(--amber)',
    icon: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.5"/>',
  },
] as const;

/* ───────── Experiencia profesional ─────────
   Para agregar un proyecto: añadí una entrada acá y sus textos
   (w7t, w7r0, w7s, w7p, w7so, w7r) en src/i18n/es.ts y en.ts  */
export const projects = [
  {
    key: 'w1',
    visual: 'cv1',
    when: '2026',
    current: true,
    badge: 'wkErp',
    stack: ['ERPNext / Frappe', 'Python', 'Docker', '.NET', 'SQL Server', 'MySQL'],
    svg: '<rect x="10" y="12" width="180" height="116" rx="10"/><path d="M10 36h180M64 36v92"/><circle cx="24" cy="24" r="3" fill="var(--ink)"/><circle cx="36" cy="24" r="3" fill="var(--ink)"/><path d="M24 52h28M24 68h28M24 84h28" stroke="var(--blue-2)"/><rect x="80" y="52" width="96" height="26" rx="5" stroke="var(--blue-2)"/><path d="M92 65h30M140 65h24"/><path d="M80 92h96M80 106h70"/>',
  },
  {
    key: 'w2',
    visual: 'cv3',
    when: '2025',
    badge: 'wkWeb',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Railway'],
    svg: '<path d="M100 18c26 22 36 46 32 74-20 14-44 14-64 0-4-28 6-52 32-74Z"/><circle cx="100" cy="58" r="12" fill="var(--mint)" stroke="none"/><path d="M58 108c14 10 28 14 42 14s28-4 42-14" stroke="var(--mint)"/><path d="M30 120h140"/>',
  },
  {
    key: 'w3',
    visual: 'cv2',
    when: '2023 – 2025',
    badge: 'wkMobile',
    stack: ['React Native', '.NET', 'WordPress', 'SQL Server', 'MySQL'],
    svg: '<rect x="62" y="10" width="76" height="120" rx="12"/><path d="M88 22h24"/><circle cx="100" cy="62" r="22" stroke="var(--amber)"/><path d="M100 50v24M92 62h16" stroke="var(--amber)"/><path d="M76 96h48M76 110h32"/>',
  },
  {
    key: 'w4',
    visual: 'cv3',
    when: '2024',
    badge: 'wkMobile',
    stack: ['Flutter', '.NET', 'SQL Server'],
    svg: '<rect x="62" y="10" width="76" height="120" rx="12"/><path d="M88 22h24"/><rect x="76" y="40" width="48" height="36" rx="5" stroke="var(--mint)"/><path d="M88 52h24M88 64h16" stroke="var(--mint)"/><path d="M76 90h48M76 104h30M76 116h40"/>',
  },
  {
    key: 'w5',
    visual: 'cv2',
    when: '2024',
    badge: 'wkWeb',
    stack: ['.NET', 'React', 'SQL Server', 'SOLID', 'Jira'],
    svg: '<circle cx="52" cy="40" r="12" stroke="var(--amber)"/><circle cx="148" cy="100" r="12" stroke="var(--amber)"/><path d="M52 52v28c0 12 10 20 24 20h60" stroke-dasharray="8 8"/><rect x="92" y="16" width="92" height="44" rx="8"/><path d="M106 32h50M106 44h30"/><rect x="16" y="82" width="92" height="44" rx="8"/><path d="M30 98h50M30 110h30"/>',
  },
  {
    key: 'w6',
    visual: 'cv1',
    when: '2023',
    badge: 'wkEnterprise',
    stack: ['Blazor MVC', '.NET Core', 'API REST', 'SQL Server'],
    svg: '<ellipse cx="100" cy="30" rx="52" ry="14"/><path d="M48 30v62c0 8 23 14 52 14s52-6 52-14V30M48 62c0 8 23 14 52 14s52-6 52-14"/><rect x="78" y="44" width="44" height="18" rx="4" fill="var(--bg)" stroke="var(--blue-2)"/><path d="M90 53h20" stroke="var(--blue-2)"/>',
  },
] as const;

/* ───────── Formación ───────── */
export const education = [
  {
    key: 'tl1',
    when: '2025',
    logo: 'assets/img/logo-aws.webp',
    alt: 'AWS Educate',
    fallback: 'AWS',
    orgKey: 'tl1o',
    tags: ['tg1', 'tg2', 'tg3'],
  },
  {
    key: 'tl2',
    when: '2025',
    logo: 'assets/img/logo-ucr.png',
    alt: 'Universidad de Costa Rica',
    fallback: 'UCR',
    org: 'Universidad de Costa Rica',
    badge: 'gradu',
    tags: ['tg4', 'tg5', 'tg6', 'tg7'],
  },
  {
    key: 'tl3',
    when: '2020',
    logo: 'assets/img/logo-colegio.jpg',
    alt: 'Colegio Omar Salazar Obando',
    fallback: 'OSO',
    orgKey: 'tl3o',
    tags: [],
  },
] as const;

/* ───────── Certificaciones ───────── */
export const certs = [
  { key: 'ce1', year: '2026', by: 'Coursera · University of California, Irvine' },
  { key: 'ce2', year: '2025', by: 'Coursera · AWS' },
  { key: 'ce3', year: '2025', by: 'Udemy' },
  { key: 'ce4', year: '2024', by: 'Udemy' },
  { key: 'ce5', year: '2024', by: 'Udemy' },
  { key: 'ce6', year: '2023', by: 'Alura LATAM · Oracle Next Education' },
  { key: 'ce7', year: '2023', by: 'Alura LATAM · Oracle Next Education' },
  { key: 'ce8', year: '2022', by: 'SCRUMstudy' },
] as const;

/* ───────── Preguntas frecuentes ───────── */
export const faqKeys = ['fq1', 'fq2', 'fq3', 'fq4', 'fq5', 'fq6'] as const;

/* ───────── Cinta de tecnologías ───────── */
export const techs = [
  '.NET', 'C#', 'SQL Server', 'React', 'Blazor', 'Angular', 'React Native', 'Flutter',
  'Node.js', 'Express', 'MongoDB', 'MySQL', 'Docker', 'AWS', 'Azure', 'Git',
  'Jira', 'Scrum', 'Python', 'ERPNext', 'Go', 'Rust', 'SOLID', 'REST APIs',
] as const;

/* ───────── Colores de lenguajes para la barra de GitHub ───────── */
export const langColors: Record<string, string> = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#563d7c',
  Java: '#b07219', Python: '#3572A5', 'C#': '#178600', PHP: '#4F5D95',
  SCSS: '#c6538c', Vue: '#41b883', Kotlin: '#A97BFF', Shell: '#89e051',
  'C++': '#f34b7d', Dart: '#00B4AB', Go: '#00ADD8', Rust: '#dea584',
};
