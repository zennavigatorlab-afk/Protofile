/**
 * ============================================================================
 * PRASANNA — Portfolio Configuration File
 * ============================================================================
 * Edit all personal information, links, projects, experiments, skills,
 * achievements, and contact details right here in one place.
 *
 * Honesty & placeholder guidelines:
 * - Leave `liveUrl`, `repoUrl`, `email`, `githubUrl`, and `linkedinUrl` as `null`
 *   until you have real, active URLs to share.
 * - Never mark unfinished work as launched or skills as expert-level.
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
  /** Editable timeline label (e.g., "Ongoing" or "2026"). */
  timeline: string;
}

export type ExperimentCategory =
  | 'Prototypes'
  | 'Electronics'
  | 'AI Research'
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

export type SkillLevel = 'Confirmed' | 'Developing';

export interface SkillItem {
  id: string;
  name: string;
  level: SkillLevel;
  description: string;
  category: 'Development' | 'AI & Data' | 'Product';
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
    profileLabel: 'Founder Profile',
    heroHeadline: 'PRASANNA',
    heroTagline: 'Building ideas into real technology.',
    heroSubtitle:
      'Independent developer exploring AI-assisted engineering, practical software products, and early-stage experiments across NEXT, ZEN CONNECT, VOLT, and ZEN LAB.',
    heroImage: '/assets/aistudio/file_00000000b2d482089fc4a0b14616b1a0_51207576.jpg',
    heroImageAlt: 'Portrait photograph of Prasanna, AI Coder and Developer',
    primaryCta: {
      label: 'Explore Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'About Me',
      href: '#about',
    },
    copyrightYear: '2026',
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

  about: {
    heading: 'Independent builder focused on useful software and clear execution.',
    /**
     * Edit these paragraphs anytime to reflect your evolving story.
     */
    paragraphs: [
      'I am Prasanna, an AI Coder & Developer drawn to the space where practical software engineering meets emerging AI capabilities. I approach technology by questioning how ideas work beneath the surface, then prototyping them cleanly into tangible tools.',
      'My interests span AI-assisted development, modern web applications, product building, and experimental hardware. Rather than chasing hype, I focus on learning fundamentals, testing small concepts quickly, and turning thoughtful research into real products.',
      'Alongside active software work, I use independent initiatives like NEXT, ZEN CONNECT, VOLT, and ZEN LAB to explore different facets of research, platforms, media technology, and product execution.',
    ],
    focusAreas: [
      {
        title: 'AI-Assisted Development',
        detail: 'Integrating modern AI workflows into research, coding, and rapid product prototyping.',
      },
      {
        title: 'Software & Web Building',
        detail: 'Crafting responsive, maintainable interfaces and clean application architectures.',
      },
      {
        title: 'Product Thinking',
        detail: 'Researching problems early, scoping practical features, and iterating from real feedback.',
      },
      {
        title: 'Technical Exploration',
        detail: 'Testing creative technology, electronics ideas, and media workflows through small experiments.',
      },
    ],
  },

  projects: [
    {
      id: 'next',
      index: '01',
      name: 'NEXT',
      tagline: 'Independent AI project research.',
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
      tagline: 'Opportunities discovery platform.',
      description:
        'A platform concept designed to make discovering relevant opportunities simpler, clearer, and better organized without clutter or noise.',
      details: [
        'ZEN CONNECT focuses on reducing friction when searching for learning paths, collaborations, and meaningful tech opportunities.',
        'Architecture work prioritizes clean filtering, readable structure, and reliable data workflows backed by modern web tooling.',
        'Currently in development; no public live link is published yet.',
      ],
      status: 'In Development',
      category: 'Platform',
      technologies: ['React', 'JavaScript', 'Firebase / Supabase'],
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
      tagline: 'AI and media technology experiments.',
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
      tagline: 'Technology and product-building initiative.',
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
      id: 'exp-prototypes',
      index: '01',
      title: 'Rapid Web & UI Prototypes',
      category: 'Prototypes',
      summary:
        'Small single-purpose web interfaces built to validate interaction ideas, navigation flows, and responsive layouts quickly.',
      notes:
        'Building minimal vertical slices early makes weak assumptions obvious before investing time into full infrastructure. Focus stays on clarity, keyboard accessibility, and fast loading across mobile and desktop.',
      status: 'Ongoing Note',
      focus: ['React', 'TypeScript', 'Responsive Layout'],
    },
    {
      id: 'exp-electronics',
      index: '02',
      title: 'Electronics & Hardware Curiosity',
      category: 'Electronics',
      summary:
        'Hands-on exploration of basic circuits, physical components, and how simple hardware systems pair with software.',
      notes:
        'Early-stage personal bench exploration focused on understanding inputs, power basics, and practical prototyping concepts rather than finished commercial hardware.',
      status: 'Exploring',
      focus: ['Hardware Basics', 'Circuit Concepts', 'Prototyping'],
    },
    {
      id: 'exp-ai-research',
      index: '03',
      title: 'Applied AI Research Notes',
      category: 'AI Research',
      summary:
        'Structured tests comparing AI-assisted coding patterns, reasoning prompts, and lightweight developer workflows.',
      notes:
        'Evaluating where AI tools genuinely save engineering time and where careful human review, verification, and simple code remain more dependable.',
      status: 'Ongoing Note',
      focus: ['Python', 'AI Workflows', 'Evaluation'],
    },
    {
      id: 'exp-creative-tech',
      index: '04',
      title: 'Creative Technology & Media',
      category: 'Creative Technology',
      summary:
        'Investigating intersections between code, clean minimalist visuals, and media workflows tied to the VOLT workspace.',
      notes:
        'Testing restrained motion, typographic systems, and practical media presentation without relying on heavy visual gimmicks or cluttered effects.',
      status: 'Prototype',
      focus: ['Motion Systems', 'Media Workflows', 'Visual Clarity'],
    },
  ] satisfies ExperimentItem[],

  /**
   * Only use honest status labels: 'Confirmed' or 'Developing'.
   */
  skills: [
    {
      id: 'skill-ai-dev',
      name: 'AI-assisted development',
      level: 'Confirmed',
      category: 'AI & Data',
      description: 'Using AI coding tools thoughtfully for planning, prototyping, debugging, and accelerating learning.',
    },
    {
      id: 'skill-web-dev',
      name: 'Web development',
      level: 'Confirmed',
      category: 'Development',
      description: 'Building responsive, accessible front-end pages with clean structure, semantics, and modern styling.',
    },
    {
      id: 'skill-react',
      name: 'React',
      level: 'Developing',
      category: 'Development',
      description: 'Structuring reusable components, state management, and interactive single-page web applications.',
    },
    {
      id: 'skill-javascript',
      name: 'JavaScript',
      level: 'Confirmed',
      category: 'Development',
      description: 'Core scripting, DOM interaction, asynchronous patterns, and practical browser-side application logic.',
    },
    {
      id: 'skill-python',
      name: 'Python',
      level: 'Developing',
      category: 'AI & Data',
      description: 'Scripting, data exploration, automation experiments, and foundational AI prototyping workflows.',
    },
    {
      id: 'skill-baas',
      name: 'Firebase and Supabase',
      level: 'Developing',
      category: 'AI & Data',
      description: 'Exploring hosted database, authentication, and backend-as-a-service setups for web projects.',
    },
    {
      id: 'skill-product-research',
      name: 'Product research',
      level: 'Confirmed',
      category: 'Product',
      description: 'Framing user problems, comparing approaches, scoping realistic MVPs, and documenting findings clearly.',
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
    note: 'Direct contact links are managed in src/config/portfolio.ts. Replace the unset placeholders below with your verified email and social profiles whenever you are ready to publish.',
    /** Example: 'hello@yourdomain.com' — leave null until ready to publish publicly. */
    email: null as string | null,
    /** Example: 'https://github.com/yourusername' — leave null until ready to publish. */
    githubUrl: null as string | null,
    /** Example: 'https://linkedin.com/in/yourusername' — leave null until ready to publish. */
    linkedinUrl: null as string | null,
  },
} as const;
