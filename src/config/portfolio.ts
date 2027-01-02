/**
 * ============================================================================
 * PRASANNA — Portfolio Configuration File
 * ============================================================================
 * Edit all personal information, links, projects, experiments, skills,
 * achievements, and contact details right here in one place.
 *
 * Honesty & placeholder guidelines:
 * - Leave `liveUrl`, `apkUrl`, `webAppUrl`, and `githubUrl` as `null` until you
 *   have real, verified URLs to publish.
 * - Never mark unfinished work as live/downloadable or invent expertise levels.
 * - Add verified features or descriptions directly to each project entry.
 */

export type ProjectFilterCategory = 'AI' | 'Software' | 'Hardware' | 'Concepts';

export type ProjectGroup =
  | 'Software & AI'
  | 'Hardware & Electronics'
  | 'Innovation Explorations';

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

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  categoryLabel: string;
  group: ProjectGroup;
  filterTags: ProjectFilterCategory[];
  status: ProjectStatus;
  description: string;
  /** Factual key points or scope only — never invent unverified features. */
  keyPoints: string[];
  icon: ProjectIconKey;
  /** Optional existing verified image path. Never invent screenshots. */
  image?: string | null;
  imageAlt?: string;
  /** Set to a verified https:// URL once launched. Leave null otherwise. */
  liveUrl?: string | null;
  /** Set to a verified APK download URL when available. Leave null otherwise. */
  apkUrl?: string | null;
  /** Set to a verified live web app URL when available. Leave null otherwise. */
  webAppUrl?: string | null;
  /** Set to a verified GitHub repository URL when public. Leave null otherwise. */
  githubUrl?: string | null;
}

export type ExperimentCategory =
  | 'AI Research'
  | 'Prototypes'
  | 'Electronics'
  | 'Creative Technology';

export interface ExperimentItem {
  id: string;
  index: string;
  title: string;
  category: ExperimentCategory;
  summary: string;
  notes: string;
  status: 'Prototype' | 'Exploring' | 'Ongoing Note';
  focus: string[];
}

export type SkillCategory = 'Frontend & Web' | 'Languages & Backend' | 'AI & Product';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  url?: string | null;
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
    fullName: 'Prasanna',
    role: 'AI Coder & Developer',
    profileLabel: 'Independent Developer',
    heroHeadline: 'Building Ideas Into Reality.',
    heroDescription:
      'I explore AI, develop digital products and turn creative ideas into working technology.',
    heroImage: '/assets/aistudio/file_00000000b2d482089fc4a0b14616b1a0_51207576.jpg',
    heroImageAlt: 'Portrait photograph of Prasanna, AI Coder and Developer',
    primaryCta: {
      label: 'Explore My Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Contact Me',
      href: '#contact',
    },
  },

  /** Top bar keeps 5 centered links plus Contact as the single action button. */
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experiments', href: '#experiments' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],

  /** Footer navigation links in the requested sequence. */
  footerNavigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experiments', href: '#experiments' },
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

  about: {
    heading: 'Independent builder focused on useful software and clear execution.',
    paragraphs: [
      'I am Prasanna, an AI Coder & Developer drawn to the intersection of practical software engineering and applied artificial intelligence. I approach technology by studying how systems work beneath the surface, then prototyping concepts into functional digital tools.',
      'My work centers on artificial intelligence, software development, web technologies, and product building—supported by hands-on technology experiments and independent research. Rather than chasing trends, I focus on strong fundamentals, iterative learning, and honest execution.',
      'Through personal initiatives including NEXT, ZEN CONNECT, VOLT, ZEN CAM, and ZEN LAB, I explore how focused research and clean engineering can turn early ideas into useful products.',
    ],
    focusAreas: [
      {
        title: 'Artificial Intelligence',
        detail: 'Investigating practical AI workflows, reasoning patterns, and intelligent software integration.',
      },
      {
        title: 'Software Development',
        detail: 'Writing structured, maintainable code across modern interfaces and application logic.',
      },
      {
        title: 'Web Technologies',
        detail: 'Building responsive, accessible web applications with React, TypeScript, and modern tooling.',
      },
      {
        title: 'Product Building',
        detail: 'Framing real problems, scoping thoughtful MVPs, and iterating toward clarity.',
      },
      {
        title: 'Technology Experiments',
        detail: 'Testing prototypes, media tools, and foundational electronics concepts hands-on.',
      },
      {
        title: 'Independent Research',
        detail: 'Documenting technical discoveries and evaluating ideas through deliberate experimentation.',
      },
    ],
  },

  zenCam: {
    name: 'ZEN CAM',
    category: 'Camera & Scanning Platform',
    description:
      'ZEN CAM — A camera and scanning platform designed for simple, practical use.',
    image: '/src/assets/images/project_zen_cam_1798866461506.jpg',
    imageAlt:
      'Minimalist black-and-white macro photograph of a matte black precision camera lens on dark slate',
    apkUrl: ZEN_CAM_URLS.apkUrl,
    webAppUrl: ZEN_CAM_URLS.webAppUrl,
  },

  /**
   * Complete 38-project directory organized across:
   * 1. Software & AI (01–11)
   * 2. Hardware & Electronics (12–14)
   * 3. Innovation Explorations (15–38)
   *
   * Note: Only paste real verified URLs into liveUrl / apkUrl / webAppUrl / githubUrl.
   * When a liveUrl or apkUrl is set, the project automatically renders in the
   * Live & Published group with the matching action button.
   */
  projects: [
    // --- Software and AI (1–11) ---
    {
      id: 'zen-connect',
      index: '01',
      name: 'ZEN CONNECT',
      categoryLabel: 'Software · Platform',
      group: 'Software & AI',
      filterTags: ['Software'],
      status: 'In Development',
      description: 'Student opportunities discovery platform.',
      keyPoints: ['Opportunity discovery focus', 'Student-oriented platform'],
      icon: 'compass',
      image: '/src/assets/images/project_zen_connect_1798775049054.jpg',
      imageAlt: 'Minimalist monochrome photograph of intersecting concrete walkways',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'next',
      index: '02',
      name: 'NEXT',
      categoryLabel: 'AI · Research',
      group: 'Software & AI',
      filterTags: ['AI'],
      status: 'Research',
      description: 'Independent AI research and reliability project.',
      keyPoints: ['Independent AI research', 'Reliability exploration'],
      icon: 'sparkles',
      image: '/src/assets/images/project_next_ai_1798775047405.jpg',
      imageAlt: 'Monochrome macro photograph of stacked smoked glass planes',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'volt',
      index: '03',
      name: 'VOLT',
      categoryLabel: 'AI · Media Experiments',
      group: 'Software & AI',
      filterTags: ['AI'],
      status: 'Experimental',
      description: 'Live audio and video AI experiments.',
      keyPoints: ['Live audio AI experiments', 'Video AI experiments'],
      icon: 'mic',
      image: '/src/assets/images/project_volt_media_1798775049064.jpg',
      imageAlt: 'Monochrome macro studio photograph of a matte black optical dial and aperture blades',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'zen-cam',
      index: '04',
      name: 'ZEN CAM',
      categoryLabel: 'Software · Camera & Scanning',
      group: 'Software & AI',
      filterTags: ['Software'],
      status: 'In Development',
      description: 'Camera and scanning platform designed for simple, practical use.',
      keyPoints: ['Camera platform', 'Scanning workflows'],
      icon: 'camera',
      image: '/src/assets/images/project_zen_cam_1798866461506.jpg',
      imageAlt: 'Minimalist black-and-white macro photograph of a matte black precision camera lens',
      apkUrl: ZEN_CAM_URLS.apkUrl,
      webAppUrl: ZEN_CAM_URLS.webAppUrl,
      githubUrl: null,
    },
    {
      id: 'zen-flow',
      index: '05',
      name: 'ZEN FLOW',
      categoryLabel: 'AI · Business Intelligence',
      group: 'Software & AI',
      filterTags: ['AI', 'Software'],
      status: 'In Development',
      description: 'Business Change Intelligence.',
      keyPoints: ['Business change tracking', 'Structured intelligence concept'],
      icon: 'trending-up',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'jeyam-tnpsc',
      index: '06',
      name: 'JEYAM TNPSC',
      categoryLabel: 'Software · Education',
      group: 'Software & AI',
      filterTags: ['Software'],
      status: 'In Development',
      description: 'Tamil and English TNPSC preparation platform.',
      keyPoints: ['Tamil and English focus', 'TNPSC preparation'],
      icon: 'book-open',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'jeyam-computer',
      index: '07',
      name: 'JEYAM COMPUTER',
      categoryLabel: 'Software · Website',
      group: 'Software & AI',
      filterTags: ['Software'],
      status: 'In Development',
      description: 'Computer and e-Sevai shop website.',
      keyPoints: ['Computer shop presence', 'e-Sevai services website'],
      icon: 'monitor',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'alpha-coder',
      index: '08',
      name: 'ALPHA CODER',
      categoryLabel: 'Software · Developer Tool',
      group: 'Software & AI',
      filterTags: ['AI', 'Software'],
      status: 'Concept',
      description: 'Workspace for vibe coders.',
      keyPoints: ['Developer workspace concept', 'AI-assisted coding focus'],
      icon: 'code',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'zen-playverse',
      index: '09',
      name: 'ZEN PLAYVERSE',
      categoryLabel: 'Software · Concept',
      group: 'Software & AI',
      filterTags: ['Software', 'Concepts'],
      status: 'Concept',
      description: 'QR-based multiplayer gaming concept.',
      keyPoints: ['QR-based entry concept', 'Multiplayer gaming'],
      icon: 'gamepad',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'zen-builder',
      index: '10',
      name: 'ZEN BUILDER',
      categoryLabel: 'Software · Concept',
      group: 'Software & AI',
      filterTags: ['Software', 'Concepts'],
      status: 'Concept',
      description: 'Product-building workspace concept.',
      keyPoints: ['Product-building focus', 'Workspace concept'],
      icon: 'layers',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'tapask',
      index: '11',
      name: 'TapAsk',
      categoryLabel: 'AI · Plugin Concept',
      group: 'Software & AI',
      filterTags: ['AI', 'Concepts'],
      status: 'Concept',
      description: 'AI assumption correction plugin concept.',
      keyPoints: ['Assumption correction focus', 'Plugin concept'],
      icon: 'mouse-pointer',
      liveUrl: null,
      githubUrl: null,
    },

    // --- Hardware and Electronics (12–14) ---
    {
      id: 'nrf-box',
      index: '12',
      name: 'NRF BOX',
      categoryLabel: 'Hardware · Electronics',
      group: 'Hardware & Electronics',
      filterTags: ['Hardware'],
      status: 'Experimental',
      description: 'Wireless research electronics project.',
      keyPoints: ['Wireless research focus', 'Electronics project'],
      icon: 'radio',
      image: '/src/assets/images/project_zen_lab_1798775049596.jpg',
      imageAlt: 'Overhead minimalist black-and-white photograph of a matte black circuit board and hardware blocks',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'protocol-zero',
      index: '13',
      name: 'PROTOCOL ZERO',
      categoryLabel: 'Hardware · Wireless Demo',
      group: 'Hardware & Electronics',
      filterTags: ['Hardware'],
      status: 'Demonstration',
      description: 'Wireless signal monitoring demonstration.',
      keyPoints: ['Signal monitoring', 'Wireless demonstration'],
      icon: 'activity',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'zen-ghost-x',
      index: '14',
      name: 'ZEN GHOST X',
      categoryLabel: 'Hardware · Concept',
      group: 'Hardware & Electronics',
      filterTags: ['Hardware', 'Concepts'],
      status: 'Concept',
      description: 'Wireless research instrument concept.',
      keyPoints: ['Wireless research focus', 'Instrument concept'],
      icon: 'wifi',
      liveUrl: null,
      githubUrl: null,
    },

    // --- Innovation Explorations (15–38) ---
    {
      id: 'project-nexus',
      index: '15',
      name: 'PROJECT NEXUS',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'network',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'zen-connect-edge-sense',
      index: '16',
      name: 'ZEN CONNECT EDGE / SENSE',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'scan',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'sightmind',
      index: '17',
      name: 'SIGHTMIND',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'eye',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'keystone',
      index: '18',
      name: 'KEYSTONE',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'key',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'rewind',
      index: '19',
      name: 'REWIND',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'rewind',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'modukey',
      index: '20',
      name: 'MODUKEY',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'boxes',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'shareport',
      index: '21',
      name: 'SHAREPORT',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'share',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'touchbridge',
      index: '22',
      name: 'TOUCHBRIDGE',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'fingerprint',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'reform',
      index: '23',
      name: 'REFORM',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'sliders',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'universal-token',
      index: '24',
      name: 'UNIVERSAL TOKEN',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'lock',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'zen-shift',
      index: '25',
      name: 'ZEN SHIFT',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'file-code',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'rf-map-x',
      index: '26',
      name: 'RF-MAP X',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'waves',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'see-through',
      index: '27',
      name: 'SEE-THROUGH',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'eye-off',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'repair',
      index: '28',
      name: 'REPAIR',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'wrench',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'silentlink',
      index: '29',
      name: 'SILENTLINK',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'link',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'energymind',
      index: '30',
      name: 'ENERGYMIND',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'battery',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'safezone',
      index: '31',
      name: 'SAFEZONE',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'shield',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'adapt',
      index: '32',
      name: 'ADAPT',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'cpu',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'lostless',
      index: '33',
      name: 'LOSTLESS',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'lightbulb',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'microguard',
      index: '34',
      name: 'MICROGUARD',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'shield-check',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'physical-internet',
      index: '35',
      name: 'PHYSICAL INTERNET',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'globe',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'zen-trustbeacon',
      index: '36',
      name: 'ZEN TRUSTBEACON',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'radio',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'zen-usb-guardian',
      index: '37',
      name: 'ZEN USB GUARDIAN',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'usb',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'zen-tampertrace',
      index: '38',
      name: 'ZEN TAMPERTRACE',
      categoryLabel: 'Innovation Exploration',
      group: 'Innovation Explorations',
      filterTags: ['Concepts'],
      status: 'Concept',
      description: 'Innovation exploration concept. Scope and notes editable in portfolio configuration.',
      keyPoints: ['Concept stage exploration'],
      icon: 'shield-alert',
      liveUrl: null,
      githubUrl: null,
    },
  ] satisfies ProjectItem[],

  experiments: [
    {
      id: 'exp-ai-research',
      index: '01',
      title: 'AI Research & Workflow Notes',
      category: 'AI Research',
      summary:
        'Structured tests examining AI-assisted coding patterns, reasoning prompts, and dependable developer workflows.',
      notes:
        'Evaluating where AI tools meaningfully accelerate engineering and where careful human review, verification, and simple code remain essential.',
      status: 'Ongoing Note',
      focus: ['Python', 'AI Workflows', 'Evaluation'],
    },
    {
      id: 'exp-prototypes',
      index: '02',
      title: 'Software & Web Prototypes',
      category: 'Prototypes',
      summary:
        'Focused single-purpose web interfaces built to validate interaction ideas, navigation flows, and responsive layouts.',
      notes:
        'Building minimal vertical slices early exposes weak assumptions before investing time in heavy infrastructure. Emphasis stays on clarity, keyboard accessibility, and fast loading.',
      status: 'Prototype',
      focus: ['React', 'TypeScript', 'Responsive Layout'],
    },
    {
      id: 'exp-electronics',
      index: '03',
      title: 'Electronics Experiments',
      category: 'Electronics',
      summary:
        'Hands-on exploration of foundational circuits, physical components, and how simple hardware pairs with software.',
      notes:
        'Early-stage personal bench exploration centered on understanding inputs, power basics, and practical hardware prototyping concepts.',
      status: 'Exploring',
      focus: ['Hardware Basics', 'Circuit Concepts', 'Prototyping'],
    },
    {
      id: 'exp-creative-tech',
      index: '04',
      title: 'Creative Technology',
      category: 'Creative Technology',
      summary:
        'Investigating intersections between code, restrained visual motion, and media workflows tied to VOLT.',
      notes:
        'Testing subtle motion systems, clean typography, and practical media tooling without heavy visual clutter or unnecessary effects.',
      status: 'Prototype',
      focus: ['Motion Systems', 'Media Workflows', 'Visual Clarity'],
    },
  ] satisfies ExperimentItem[],

  /**
   * Honest descriptions of each skill without invented expertise levels.
   */
  skills: [
    {
      id: 'skill-ai-coding',
      name: 'AI-assisted coding',
      category: 'AI & Product',
      description:
        'Using modern AI coding assistants for architecture planning, rapid prototyping, debugging, and iterative development.',
    },
    {
      id: 'skill-react',
      name: 'React',
      category: 'Frontend & Web',
      description:
        'Building modular component interfaces, interactive views, and responsive single-page applications.',
    },
    {
      id: 'skill-javascript',
      name: 'JavaScript',
      category: 'Languages & Backend',
      description:
        'Writing clean client-side logic, asynchronous workflows, and interactive browser features.',
    },
    {
      id: 'skill-typescript',
      name: 'TypeScript',
      category: 'Languages & Backend',
      description:
        'Applying static typing across React components and configuration structures for predictable builds.',
    },
    {
      id: 'skill-python',
      name: 'Python',
      category: 'Languages & Backend',
      description:
        'Scripting, automation experiments, data handling, and early-stage AI research prototyping.',
    },
    {
      id: 'skill-web-dev',
      name: 'Web development',
      category: 'Frontend & Web',
      description:
        'Crafting accessible HTML, responsive CSS/Tailwind layouts, and fast static production bundles.',
    },
    {
      id: 'skill-firebase',
      name: 'Firebase',
      category: 'Languages & Backend',
      description:
        'Working with hosted authentication, document databases, and real-time web application backends.',
    },
    {
      id: 'skill-supabase',
      name: 'Supabase',
      category: 'Languages & Backend',
      description:
        'Exploring PostgreSQL-backed APIs, authentication, and structured data storage for web products.',
    },
    {
      id: 'skill-product-research',
      name: 'Product research',
      category: 'AI & Product',
      description:
        'Framing user problems, evaluating technical approaches, scoping practical MVPs, and documenting insights.',
    },
  ] satisfies SkillItem[],

  /**
   * Intentionally left empty to avoid fabricated awards, certificates, or scores.
   */
  achievements: [] as AchievementItem[],

  contact: {
    heading: 'Open to thoughtful conversations, collaborations, and ideas worth building.',
    message:
      'Whether you want to discuss AI research, software experiments, or product ideas, feel free to send an email directly or connect via GitHub and LinkedIn.',
    email: 'Zen.navigator.lab@gmail.com',
  },
} as const;
