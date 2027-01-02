/**
 * ============================================================================
 * PRASANNA — Portfolio Configuration File
 * ============================================================================
 * Edit all personal information, links, projects, experiments, skills,
 * achievements, and contact details right here in one place.
 *
 * Honesty & placeholder guidelines:
 * - Leave `liveUrl`, `repoUrl`, and `email` as `null` until you have
 *   verified, active addresses to publish.
 * - Never mark unfinished work as launched or invent expertise levels.
 * - Add verified achievements directly to the `achievements` array below.
 */

export type ProjectCategory = 'AI & Research' | 'Platform' | 'Experiments' | 'Initiative';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  details: string[];
  status: 'Research' | 'In Development' | 'Experimental' | 'Active Initiative';
  category: ProjectCategory;
  technologies: string[];
  image: string;
  imageAlt: string;
  /** Set to a full https:// URL once publicly launched. Leave null otherwise. */
  liveUrl: string | null;
  /** Optional source repository URL. Leave null if private or not yet published. */
  repoUrl: string | null;
  /** Editable timeline label (e.g., "Ongoing"). */
  timeline: string;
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
  /** Optional proof or verification URL. */
  url?: string | null;
}

export interface NavItem {
  label: string;
  href: string;
}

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
    /**
     * Edit these paragraphs anytime to reflect your evolving story.
     */
    paragraphs: [
      'I am Prasanna, an AI Coder & Developer drawn to the intersection of practical software engineering and applied artificial intelligence. I approach technology by studying how systems work beneath the surface, then prototyping concepts into functional digital tools.',
      'My work centers on artificial intelligence, software development, web technologies, and product building—supported by hands-on technology experiments and independent research. Rather than chasing trends, I focus on strong fundamentals, iterative learning, and honest execution.',
      'Through personal initiatives including NEXT, ZEN CONNECT, VOLT, and ZEN LAB, I explore how focused research and clean engineering can turn early ideas into useful products.',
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

  projects: [
    {
      id: 'next',
      index: '01',
      name: 'NEXT',
      tagline: 'Independent AI Project Research.',
      description:
        'An independent research effort exploring applied AI workflows, problem framing, and practical ways intelligent systems can support everyday product building.',
      details: [
        'NEXT serves as a structured sandbox for investigating emerging AI capabilities before turning promising concepts into full software applications.',
        'Current work centers on documenting technical findings, testing prompt and workflow patterns, and evaluating practical reliability over surface-level demos.',
        'Project scope evolves organically as experiments reveal what is genuinely useful to build next.',
      ],
      status: 'Research',
      category: 'AI & Research',
      technologies: ['Python', 'AI Research', 'Product Research'],
      image: '/src/assets/images/project_next_ai_1798775047405.jpg',
      imageAlt:
        'Monochrome macro photograph of stacked smoked glass planes refracting a single soft beam of light',
      liveUrl: null,
      repoUrl: null,
      timeline: 'Ongoing',
    },
    {
      id: 'zen-connect',
      index: '02',
      name: 'ZEN CONNECT',
      tagline: 'Opportunities Discovery Platform.',
      description:
        'A platform concept designed to make discovering relevant opportunities simpler, clearer, and better organized without clutter or noise.',
      details: [
        'ZEN CONNECT focuses on reducing friction when searching for learning paths, collaborations, and meaningful tech opportunities.',
        'Architecture work prioritizes clean filtering, readable structure, and reliable data workflows backed by modern web tooling.',
        'Currently in development; no public live link is published yet.',
      ],
      status: 'In Development',
      category: 'Platform',
      technologies: ['React', 'TypeScript', 'Firebase / Supabase'],
      image: '/src/assets/images/project_zen_connect_1798775049054.jpg',
      imageAlt:
        'Minimalist high-contrast black-and-white photograph of intersecting architectural concrete walkways',
      liveUrl: null,
      repoUrl: null,
      timeline: 'In Progress',
    },
    {
      id: 'volt',
      index: '03',
      name: 'VOLT',
      tagline: 'AI and Media Technology Experiments.',
      description:
        'A focused series of experiments combining AI tools with modern media workflows, creative production, and interactive digital presentation.',
      details: [
        'VOLT explores how software and AI can streamline visual, audio, and creative experimentation for independent builders.',
        'Each test examines a specific question—from faster asset preparation to cleaner media tooling—and records practical constraints honestly.',
        'Kept intentionally experimental while refining which ideas deserve dedicated product development.',
      ],
      status: 'Experimental',
      category: 'Experiments',
      technologies: ['AI Workflows', 'Web Development', 'Media Tech'],
      image: '/src/assets/images/project_volt_media_1798775049064.jpg',
      imageAlt:
        'Monochrome macro studio photograph of a knurled matte black optical dial and aperture blades',
      liveUrl: null,
      repoUrl: null,
      timeline: 'Ongoing',
    },
    {
      id: 'zen-lab',
      index: '04',
      name: 'ZEN LAB',
      tagline: 'Technology and Product Building Initiative.',
      description:
        'An overarching personal initiative bringing together software prototypes, technology research, and disciplined product-building experiments under one roof.',
      details: [
        'ZEN LAB provides a consistent home for testing early-stage ideas across web development, automation, electronics curiosity, and structured product design.',
        'The goal is steady, honest iteration: validate concepts, document lessons learned, and carry strong ideas forward into usable releases.',
        'Serves as the umbrella workspace connecting research notes and future standalone builds.',
      ],
      status: 'Active Initiative',
      category: 'Initiative',
      technologies: ['React', 'Python', 'Product Research'],
      image: '/src/assets/images/project_zen_lab_1798775049596.jpg',
      imageAlt:
        'Overhead minimalist black-and-white photograph of a matte black circuit board, calipers, and hardware blocks',
      liveUrl: null,
      repoUrl: null,
      timeline: 'Ongoing',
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
   * To add a verified achievement later, insert an object following this format:
   *
   * {
   *   id: 'unique-id',
   *   title: 'Verified Achievement Title',
   *   issuer: 'Organization or Event Name',
   *   date: 'Month Year',
   *   description: 'Short factual summary of the achievement.',
   *   url: null,
   * }
   */
  achievements: [] as AchievementItem[],

  contact: {
    heading: 'Open to thoughtful conversations, collaborations, and ideas worth building.',
    message:
      'Whether you want to discuss AI research, software experiments, or product ideas, feel free to connect via GitHub or LinkedIn. Email can be added anytime in src/config/portfolio.ts.',
    /** Example: 'hello@yourdomain.com' — leave null until you choose to publish one. */
    email: null as string | null,
  },
} as const;
