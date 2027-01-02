/**
 * ============================================================================
 * PRASANNA · ZEN LAB — Portfolio Configuration File
 * ============================================================================
 * Single source of truth for all personal details, projects, explorations,
 * process steps, skills, journey milestones, and links.
 *
 * Honesty guidelines:
 * - Leave `liveUrl`, `apkUrl`, `webAppUrl`, and `githubUrl` as `null` until you
 *   have real, verified URLs to publish.
 * - Never invent credentials, internships, employment, screenshots, or stats.
 */

export type ProjectFilterCategory = 'AI' | 'Software' | 'Hardware' | 'Concepts';

export type ProjectStatus =
  | 'Live'
  | 'In Development'
  | 'Research'
  | 'Experimental'
  | 'Demonstration'
  | 'Concept';

export type ProjectIconKey =
  | 'compass'
  | 'sparkles'
  | 'mic'
  | 'camera'
  | 'trending-up'
  | 'book-open'
  | 'monitor'
  | 'code'
  | 'gamepad'
  | 'layers'
  | 'mouse-pointer'
  | 'radio'
  | 'activity'
  | 'wifi'
  | 'network'
  | 'scan'
  | 'eye'
  | 'key'
  | 'rewind'
  | 'boxes'
  | 'share'
  | 'fingerprint'
  | 'sliders'
  | 'lock'
  | 'file-code'
  | 'waves'
  | 'eye-off'
  | 'wrench'
  | 'link'
  | 'battery'
  | 'shield'
  | 'cpu'
  | 'globe'
  | 'shield-check'
  | 'usb'
  | 'shield-alert'
  | 'lightbulb';

export interface ProjectCaseStudy {
  intent: string;
  approach: string;
  currentStage: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  categoryLabel: string;
  discipline: ProjectFilterCategory[];
  status: ProjectStatus;
  description: string;
  features: string[];
  icon: ProjectIconKey;
  /** Only set when a real screenshot or verified project visual exists. */
  image?: string | null;
  imageAlt?: string;
  /** Optional real links — leave null until verified and published. */
  liveUrl?: string | null;
  apkUrl?: string | null;
  webAppUrl?: string | null;
  githubUrl?: string | null;
  /** Present when an honest editorial case study overview is available. */
  caseStudy?: ProjectCaseStudy | null;
}

export interface ExplorationItem {
  id: string;
  index: string;
  name: string;
  categoryLabel: string;
  discipline: ProjectFilterCategory;
  status: 'Concept' | 'Exploration';
  description: string;
  icon: ProjectIconKey;
  githubUrl?: string | null;
  liveUrl?: string | null;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface JourneyItem {
  id: string;
  stage: string;
  title: string;
  summary: string;
  related: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

const ZEN_CAM_URLS = {
  /** Paste your real APK download URL here (e.g. 'https://.../zen-cam.apk'). */
  apkUrl: null as string | null,
  /** Paste your live ZEN CAM Web App URL here (e.g. 'https://...'). */
  webAppUrl: null as string | null,
};

export const PORTFOLIO_CONFIG = {
  identity: {
    brand: 'PRASANNA',
    studioBrand: 'ZEN LAB',
    fullName: 'Prasanna',
    role: 'AI Coder & Developer',
    location: 'Tamil Nadu, India',
    websiteUrl: 'https://zenlabdev.vercel.app/',
    heroGreeting: "Hi, I'm Prasanna.",
    heroLine: 'Somewhere between ideas and technology.',
    heroDescription:
      'I explore technology through software development, AI research and electronics experiments, turning practical problems into working ideas.',
    heroImage: '/assets/aistudio/file_00000000b2d482089fc4a0b14616b1a0_51207576.jpg',
    heroImageAlt: 'Portrait photograph of Prasanna, AI Coder and Developer',
    workspaceImage: '/src/assets/images/hero_workspace_minimal_1798775047281.jpg',
    workspaceImageAlt:
      'Minimalist monochrome studio desk with laptop, notebook, and mechanical pen in natural side lighting',
    primaryCta: {
      label: 'Explore My Work',
      href: '#projects',
    },
    secondaryCta: {
      label: 'View GitHub',
      href: 'https://github.com/zennavigatorlab-afk',
    },
  },

  /** Exact requested navigation order: 6 center links + Contact primary action. */
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Process', href: '#process' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],

  socials: {
    github: {
      label: 'GitHub',
      handle: 'zennavigatorlab-afk',
      url: 'https://github.com/zennavigatorlab-afk',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'zen-lab-545279437',
      url: 'https://www.linkedin.com/in/zen-lab-545279437/',
    },
  },

  process: [
    {
      number: '01',
      title: 'Discover',
      summary: 'Identify an everyday problem.',
      detail:
        'Start by paying close attention to friction in real workflows—whether for students, local businesses, media builders, or everyday hardware curiosity.',
    },
    {
      number: '02',
      title: 'Design',
      summary: 'Explore possible solutions.',
      detail:
        'Sketch straightforward structures, weigh trade-offs honestly, and keep interfaces calm and readable before writing heavy code.',
    },
    {
      number: '03',
      title: 'Develop',
      summary: 'Build the solution.',
      detail:
        'Turn the concept into working software, AI workflows, or hardware prototypes using React, TypeScript, Python, and AI-assisted development.',
    },
    {
      number: '04',
      title: 'Experiment',
      summary: 'Test, learn and improve.',
      detail:
        'Examine what actually works in practice, document limitations candidly, and carry those lessons forward into the next iteration under ZEN LAB.',
    },
  ] satisfies ProcessStep[],

  /**
   * 12 Core Visual Project Showcases (01–12).
   * Only factual descriptions, scope notes, and real verified assets/links are included.
   */
  projects: [
    {
      id: 'zen-connect',
      index: '01',
      name: 'ZEN CONNECT',
      categoryLabel: 'Platform · Software',
      discipline: ['Software'],
      status: 'In Development',
      description: 'Student opportunities discovery platform.',
      features: [
        'Structured discovery for student opportunities',
        'Focused on clarity and reduced clutter',
        'Built with modern web architecture',
      ],
      icon: 'compass',
      image: '/src/assets/images/project_zen_connect_1798775049054.jpg',
      imageAlt: 'Minimalist monochrome photograph of intersecting concrete walkways',
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        intent:
          'Help students find relevant opportunities without digging through scattered, noisy feeds.',
        approach:
          'Organizing opportunity listings behind clean filtering and a calm, mobile-first reading layout.',
        currentStage:
          'In active development. No public URL is published until testing and content curation are ready.',
      },
    },
    {
      id: 'next',
      index: '02',
      name: 'NEXT',
      categoryLabel: 'AI · Independent Research',
      discipline: ['AI'],
      status: 'Research',
      description: 'Independent AI research and reliability.',
      features: [
        'Independent applied AI research sandbox',
        'Reliability-focused workflow evaluation',
        'Practical documentation before full builds',
      ],
      icon: 'sparkles',
      image: '/src/assets/images/project_next_ai_1798775047405.jpg',
      imageAlt: 'Monochrome macro photograph of stacked smoked glass planes refracting white light',
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        intent:
          'Examine how AI systems can be applied reliably to practical software problems instead of surface-level demos.',
        approach:
          'Running focused workflow tests in Python and documenting where AI genuinely helps versus where deterministic code works better.',
        currentStage:
          'Ongoing independent research under ZEN LAB.',
      },
    },
    {
      id: 'volt',
      index: '03',
      name: 'VOLT',
      categoryLabel: 'AI · Audio & Video Experiments',
      discipline: ['AI'],
      status: 'Experimental',
      description: 'Live audio and video AI experiments.',
      features: [
        'Live audio AI experimentation',
        'Video and media AI workflow tests',
        'Built for practical creative exploration',
      ],
      icon: 'mic',
      image: '/src/assets/images/project_volt_media_1798775049064.jpg',
      imageAlt: 'Monochrome macro studio photograph of a matte black optical dial and aperture blades',
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        intent:
          'Explore how AI can support live audio and video processing workflows for independent creators and developers.',
        approach:
          'Iterating through small, isolated media prototypes to evaluate responsiveness and practical constraints.',
        currentStage:
          'Experimental phase with ongoing media research notes.',
      },
    },
    {
      id: 'zen-cam',
      index: '04',
      name: 'ZEN CAM',
      categoryLabel: 'Software · Camera & Scanning',
      discipline: ['Software'],
      status: 'In Development',
      description: 'Camera and scanning platform designed for simple, practical use.',
      features: [
        'Practical camera workflow focus',
        'Document and everyday scanning platform',
        'Designed for web and Android APK distribution',
      ],
      icon: 'camera',
      image: '/src/assets/images/project_zen_cam_1798866461506.jpg',
      imageAlt: 'Minimalist black-and-white macro photograph of a matte black precision camera lens',
      apkUrl: ZEN_CAM_URLS.apkUrl,
      webAppUrl: ZEN_CAM_URLS.webAppUrl,
      githubUrl: null,
      caseStudy: {
        intent:
          'Offer a straightforward camera and scanning utility without unnecessary clutter.',
        approach:
          'Keeping both the Android APK path and web app distribution configurable in one place (`src/config/portfolio.ts`).',
        currentStage:
          'In development. Download APK and Open Web App links appear automatically once real URLs are added.',
      },
    },
    {
      id: 'zen-flow',
      index: '05',
      name: 'ZEN FLOW',
      categoryLabel: 'AI · Business Intelligence',
      discipline: ['AI', 'Software'],
      status: 'In Development',
      description: 'Business Change Intelligence.',
      features: [
        'Focus on business change tracking',
        'Structured intelligence perspective',
      ],
      icon: 'trending-up',
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        intent:
          'Explore clearer ways for teams or small businesses to track and understand meaningful operational changes.',
        approach:
          'Structuring the concept around readable signals rather than noisy dashboards.',
        currentStage: 'In development.',
      },
    },
    {
      id: 'jeyam-tnpsc',
      index: '06',
      name: 'JEYAM TNPSC',
      categoryLabel: 'Software · Education',
      discipline: ['Software'],
      status: 'In Development',
      description: 'Tamil and English exam preparation platform.',
      features: [
        'Bilingual Tamil and English focus',
        'TNPSC exam preparation context',
      ],
      icon: 'book-open',
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        intent:
          'Provide a clear, approachable study platform supporting both Tamil and English learners preparing for TNPSC exams.',
        approach:
          'Prioritizing mobile legibility and straightforward navigation for everyday revision.',
        currentStage: 'In development.',
      },
    },
    {
      id: 'jeyam-computer',
      index: '07',
      name: 'JEYAM COMPUTER',
      categoryLabel: 'Software · Local Web Presence',
      discipline: ['Software'],
      status: 'In Development',
      description: 'Computer and e-Sevai shop website.',
      features: [
        'Local computer shop website',
        'e-Sevai services information layout',
      ],
      icon: 'monitor',
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        intent:
          'Give a local computer and e-Sevai service shop a clean, dependable digital presence.',
        approach:
          'Focusing on mobile accessibility so customers can understand available services easily.',
        currentStage: 'In development.',
      },
    },
    {
      id: 'alpha-coder',
      index: '08',
      name: 'ALPHA CODER',
      categoryLabel: 'AI · Developer Workspace',
      discipline: ['AI', 'Software', 'Concepts'],
      status: 'Concept',
      description: 'Vibe coder workspace concept.',
      features: [
        'Workspace concept for vibe coders',
        'Centered on AI-assisted building',
      ],
      icon: 'code',
      liveUrl: null,
      githubUrl: null,
      caseStudy: null,
    },
    {
      id: 'zen-playverse',
      index: '09',
      name: 'ZEN PLAYVERSE',
      categoryLabel: 'Software · Gaming Concept',
      discipline: ['Software', 'Concepts'],
      status: 'Concept',
      description: 'Multiplayer gaming concept.',
      features: [
        'QR-based multiplayer gaming direction',
        'Concept-stage interactive exploration',
      ],
      icon: 'gamepad',
      liveUrl: null,
      githubUrl: null,
      caseStudy: null,
    },
    {
      id: 'nrf-box',
      index: '10',
      name: 'NRF BOX',
      categoryLabel: 'Hardware · Wireless Electronics',
      discipline: ['Hardware'],
      status: 'Experimental',
      description: 'Wireless electronics research prototype.',
      features: [
        'Wireless research electronics benchwork',
        'Hands-on hardware prototype exploration',
      ],
      icon: 'radio',
      image: '/src/assets/images/project_zen_lab_1798775049596.jpg',
      imageAlt: 'Overhead minimalist black-and-white photograph of a matte black circuit board and hardware blocks',
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        intent:
          'Learn how wireless modules and compact electronics behave through practical hands-on prototyping.',
        approach:
          'Exploring foundational circuitry, component layout, and wireless research principles incrementally.',
        currentStage: 'Experimental hardware prototype.',
      },
    },
    {
      id: 'protocol-zero',
      index: '11',
      name: 'PROTOCOL ZERO',
      categoryLabel: 'Hardware · Signal Monitoring',
      discipline: ['Hardware'],
      status: 'Demonstration',
      description: 'Wireless signal monitoring demonstration.',
      features: [
        'Wireless signal monitoring concept',
        'Educational demonstration focus',
      ],
      icon: 'activity',
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        intent:
          'Demonstrate basic wireless signal monitoring principles in a structured, understandable way.',
        approach:
          'Pairing hardware curiosity with clear observation of signal behavior.',
        currentStage: 'Demonstration / research stage.',
      },
    },
    {
      id: 'zen-ghost-x',
      index: '12',
      name: 'ZEN GHOST X',
      categoryLabel: 'Hardware · Instrument Concept',
      discipline: ['Hardware', 'Concepts'],
      status: 'Concept',
      description: 'Wireless research instrument concept.',
      features: [
        'Wireless research instrument idea',
        'Early-stage conceptual hardware note',
      ],
      icon: 'wifi',
      liveUrl: null,
      githubUrl: null,
      caseStudy: null,
    },
  ] satisfies ProjectItem[],

  /**
   * Remaining 26 Innovation Explorations & early concepts preserved cleanly.
   * Descriptions stay strictly honest with zero fabricated technical claims.
   */
  explorations: [
    {
      id: 'zen-builder',
      index: '13',
      name: 'ZEN BUILDER',
      categoryLabel: 'Workspace Concept',
      discipline: 'Software',
      status: 'Concept',
      description: 'Product-building workspace concept.',
      icon: 'layers',
    },
    {
      id: 'tapask',
      index: '14',
      name: 'TapAsk',
      categoryLabel: 'AI Plugin Concept',
      discipline: 'AI',
      status: 'Concept',
      description: 'AI assumption correction plugin concept.',
      icon: 'mouse-pointer',
    },
    {
      id: 'project-nexus',
      index: '15',
      name: 'PROJECT NEXUS',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'network',
    },
    {
      id: 'zen-connect-edge-sense',
      index: '16',
      name: 'ZEN CONNECT EDGE / SENSE',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'scan',
    },
    {
      id: 'sightmind',
      index: '17',
      name: 'SIGHTMIND',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'eye',
    },
    {
      id: 'keystone',
      index: '18',
      name: 'KEYSTONE',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'key',
    },
    {
      id: 'rewind',
      index: '19',
      name: 'REWIND',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'rewind',
    },
    {
      id: 'modukey',
      index: '20',
      name: 'MODUKEY',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'boxes',
    },
    {
      id: 'shareport',
      index: '21',
      name: 'SHAREPORT',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'share',
    },
    {
      id: 'touchbridge',
      index: '22',
      name: 'TOUCHBRIDGE',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'fingerprint',
    },
    {
      id: 'reform',
      index: '23',
      name: 'REFORM',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'sliders',
    },
    {
      id: 'universal-token',
      index: '24',
      name: 'UNIVERSAL TOKEN',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'lock',
    },
    {
      id: 'zen-shift',
      index: '25',
      name: 'ZEN SHIFT',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'file-code',
    },
    {
      id: 'rf-map-x',
      index: '26',
      name: 'RF-MAP X',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Hardware',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'waves',
    },
    {
      id: 'see-through',
      index: '27',
      name: 'SEE-THROUGH',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'eye-off',
    },
    {
      id: 'repair',
      index: '28',
      name: 'REPAIR',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'wrench',
    },
    {
      id: 'silentlink',
      index: '29',
      name: 'SILENTLINK',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'link',
    },
    {
      id: 'energymind',
      index: '30',
      name: 'ENERGYMIND',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'battery',
    },
    {
      id: 'safezone',
      index: '31',
      name: 'SAFEZONE',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'shield',
    },
    {
      id: 'adapt',
      index: '32',
      name: 'ADAPT',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'cpu',
    },
    {
      id: 'lostless',
      index: '33',
      name: 'LOSTLESS',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'lightbulb',
    },
    {
      id: 'microguard',
      index: '34',
      name: 'MICROGUARD',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'shield-check',
    },
    {
      id: 'physical-internet',
      index: '35',
      name: 'PHYSICAL INTERNET',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'globe',
    },
    {
      id: 'zen-trustbeacon',
      index: '36',
      name: 'ZEN TRUSTBEACON',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'radio',
    },
    {
      id: 'zen-usb-guardian',
      index: '37',
      name: 'ZEN USB GUARDIAN',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Hardware',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'usb',
    },
    {
      id: 'zen-tampertrace',
      index: '38',
      name: 'ZEN TAMPERTRACE',
      categoryLabel: 'Innovation Exploration',
      discipline: 'Concepts',
      status: 'Exploration',
      description: 'Early-stage exploration recorded in ZEN LAB.',
      icon: 'shield-alert',
    },
  ] satisfies ExplorationItem[],

  about: {
    heading: 'Independent technology enthusiast & AI coder from Tamil Nadu.',
    paragraphs: [
      'I am Prasanna, building independently under ZEN LAB from Tamil Nadu. I enjoy sitting somewhere between raw ideas and working technology—exploring how software, artificial intelligence, and electronics can solve practical everyday problems.',
      'My approach stays grounded in curiosity and honesty: question how a system works, sketch a simple design, build a working version using modern web and AI-assisted workflows, and learn from what actually happens in practice.',
      'Whether working on student opportunity discovery (ZEN CONNECT), AI reliability research (NEXT), live audio/video experiments (VOLT), camera tooling (ZEN CAM), or wireless electronics benchwork (NRF BOX), every project is a step toward clearer engineering.',
    ],
    details: [
      { label: 'Name', value: 'Prasanna' },
      { label: 'Role', value: 'AI Coder & Developer' },
      { label: 'Initiative', value: 'ZEN LAB' },
      { label: 'Location', value: 'Tamil Nadu, India' },
    ],
  },

  /**
   * 6 exact requested categories using only technologies actually used or explored.
   */
  skills: [
    {
      id: 'web-development',
      title: 'Web Development',
      description: 'Responsive front-end interfaces, clean markup, and modern single-page builds.',
      items: ['HTML & CSS', 'Responsive Design', 'React', 'Tailwind CSS', 'Vite'],
    },
    {
      id: 'programming',
      title: 'Programming',
      description: 'Core languages used across web software, scripting, and prototype logic.',
      items: ['JavaScript', 'TypeScript', 'Python'],
    },
    {
      id: 'ai-research',
      title: 'AI & Research',
      description: 'Applying AI thoughtfully to coding workflows, media tests, and reliability research.',
      items: ['AI-Assisted Coding', 'AI Workflow Research', 'Reliability Exploration', 'Audio & Video AI Experiments'],
    },
    {
      id: 'databases',
      title: 'Databases',
      description: 'Hosted backends and structured data platforms explored for web applications.',
      items: ['Firebase', 'Supabase'],
    },
    {
      id: 'electronics-iot',
      title: 'Electronics & IoT',
      description: 'Hands-on curiosity exploring circuits, wireless concepts, and signal monitoring.',
      items: ['Circuit Fundamentals', 'Wireless Research (NRF / RF)', 'Signal Monitoring Prototypes'],
    },
    {
      id: 'development-tools',
      title: 'Development Tools',
      description: 'Workflows for version control, clean dependency management, and static deployment.',
      items: ['Git & GitHub', 'npm & Package Management', 'Vercel Deployment', 'Product Research'],
    },
  ] satisfies SkillGroup[],

  /**
   * Honest stage-based timeline of real projects, experiments, and learning.
   * No invented internships, employment, degrees, or fabricated dates.
   */
  journey: [
    {
      id: 'foundations',
      stage: 'Stage 01',
      title: 'Web & Programming Foundations',
      summary:
        'Started exploring how websites and software work—learning HTML, CSS, JavaScript, responsive layouts, and foundational Python scripting through hands-on practice.',
      related: ['Web Development', 'JavaScript', 'Python'],
    },
    {
      id: 'ai-assisted',
      stage: 'Stage 02',
      title: 'AI-Assisted Building & Research',
      summary:
        'Adopted AI-assisted coding workflows to accelerate prototyping while focusing on reliability, clear problem framing, and verifying outputs carefully.',
      related: ['NEXT', 'VOLT', 'TapAsk'],
    },
    {
      id: 'software-platforms',
      stage: 'Stage 03',
      title: 'Practical Software Platforms',
      summary:
        'Expanded into building real-world web platforms and utilities spanning student discovery, exam preparation, local shop websites, business intelligence, and scanning.',
      related: ['ZEN CONNECT', 'ZEN CAM', 'ZEN FLOW', 'JEYAM TNPSC', 'JEYAM COMPUTER'],
    },
    {
      id: 'hardware-bench',
      stage: 'Stage 04',
      title: 'Electronics & Wireless Curiosity',
      summary:
        'Began experimenting with foundational electronics and wireless concepts to understand how hardware instruments and signal monitoring systems behave.',
      related: ['NRF BOX', 'PROTOCOL ZERO', 'ZEN GHOST X'],
    },
    {
      id: 'zen-lab-now',
      stage: 'Current Focus',
      title: 'ZEN LAB — Ongoing Exploration',
      summary:
        'Bringing active software builds, AI research notes, hardware benchwork, and early innovation explorations together under ZEN LAB while steadily shipping verified releases.',
      related: ['ZEN LAB', 'ALPHA CODER', 'ZEN PLAYVERSE', 'Explorations'],
    },
  ] satisfies JourneyItem[],

  contact: {
    heading: "Let's build something clear and useful.",
    message:
      'Open to conversations about AI research, software projects, electronics experiments, and practical collaborations. Use the message composer below to draft an email straight in your mail app, or connect directly on GitHub and LinkedIn.',
    email: 'Zen.navigator.lab@gmail.com',
  },
} as const;
