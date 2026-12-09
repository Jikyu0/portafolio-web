import type { Language } from '../../shared/i18n'

type Localized = Record<Language, string>

/** Case study chapters, in storytelling order. */
export type GallerySection = 'brand' | 'research' | 'process' | 'design' | 'showcase'

/**
 * How an image is presented:
 * - image: full width (default)
 * - mockup: transparent device mockup, centered and contained
 * - page: tall full-page screenshot, shown in a browser frame that scrolls on hover
 * - tile: phone screen or square creative, in a 3-column grid with its neighbours
 * - screen: desktop screenshot, in a 2-column grid so it stays readable
 */
export type ImageKind = 'image' | 'mockup' | 'page' | 'tile' | 'screen'

/** Kinds laid out together in a grid with their consecutive neighbours of the same kind. */
export type GridKind = Extract<ImageKind, 'tile' | 'screen'>

export interface ProjectImage {
  src: string
  alt: Localized
  section: GallerySection
  kind?: ImageKind
}

export type ProjectCategory = 'product' | 'ux-ui' | 'web' | 'ecommerce'

export interface Project {
  slug: string
  name: string
  year: number
  category: ProjectCategory
  role: Localized
  summary: Localized
  tools: string[]
  /** Brand accent used for the card and case study page. */
  accent: string
  liveUrl?: string
  repoUrl?: string
  /** Card and hero image. Paths are relative to /public. */
  cover?: string
  /** Case study images, in storytelling order. */
  gallery: ProjectImage[]
  /** Transparent single-screen phone mockups, used for animated strips. */
  phones?: string[]
}

const img = (slug: string, name: string) => `/projects/${slug}/${name}.webp`
const phones = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => img(slug, `phone-${i + 1}`))


export const projects: Project[] = [
  {
    slug: 'menart',
    name: 'Menart',
    year: 2026,
    category: 'product',
    role: { es: 'Branding, UX/UI y Frontend', en: 'Branding, UX/UI & Frontend' },
    summary: {
      es: 'SaaS de menús digitales para restaurantes: menú con QR, pedidos por WhatsApp, reservas y panel de administración.',
      en: 'Digital menu SaaS for restaurants: QR menus, WhatsApp orders, reservations and an admin dashboard.',
    },
    tools: ['Figma', 'React', 'TypeScript', 'Tailwind', 'Supabase'],
    accent: '#F5A524',
    cover: img('menart', 'cover'),
    gallery: [
      { src: img('menart', 'branding'), alt: { es: 'Brand board de Menart: logo, colores y tipografía', en: 'Menart brand board: logo, colors and typography' }, section: 'brand' },
      { src: img('menart', 'admin-menu-style'), alt: { es: 'Panel de administración: personalización del menú con vista previa en tiempo real', en: 'Admin panel: menu customization with a real-time preview' }, section: 'design' },
      { src: img('menart', 'landing'), alt: { es: 'Landing page de Menart en producción', en: 'Menart landing page in production' }, section: 'showcase' },
    ],
    phones: phones('menart', 5),
    liveUrl: 'https://menart.app',
  },
  {
    slug: 'raizar',
    name: 'RaizAR',
    year: 2025,
    category: 'ux-ui',
    role: { es: 'UX/UI, Frontend y Backend (PWA)', en: 'UX/UI, Frontend & Backend (PWA)' },
    summary: {
      es: 'PWA que convierte la herencia cultural del viche en una experiencia interactiva de aprendizaje con historias, visuales y exploración.',
      en: "A PWA that turns viche's cultural heritage into an interactive learning experience through storytelling, visuals and exploration.",
    },
    tools: ['Figma', 'React', 'TypeScript', 'Blender'],
    accent: '#6B7A1E',
    cover: img('raizar', 'cover'),
    gallery: [
      { src: img('raizar', 'empathy-map'), alt: { es: 'Mapa de empatía', en: 'Empathy map' }, section: 'research' },
      { src: img('raizar', 'card-sorting'), alt: { es: 'Resultados del card sorting', en: 'Card sorting results' }, section: 'research' },
      { src: img('raizar', 'wireframes'), alt: { es: 'Wireframes de baja fidelidad', en: 'Low-fidelity wireframes' }, section: 'process' },
      { src: img('raizar', 'onboarding'), alt: { es: 'Flujo de onboarding', en: 'Onboarding flow' }, section: 'design' },
      { src: img('raizar', 'screens'), alt: { es: 'Pantallas principales de la app', en: 'Main app screens' }, section: 'design' },
      { src: img('raizar', 'mockup-hero'), alt: { es: 'Mockups de RaizAR en iPhone', en: 'RaizAR iPhone mockups' }, section: 'showcase', kind: 'mockup' },
    ],
    phones: phones('raizar', 9),
  },
  {
    slug: 'voyako',
    name: 'Voyako',
    year: 2025,
    category: 'ux-ui',
    role: { es: 'Rediseño UX/UI de app', en: 'UX/UI App Redesign' },
    summary: {
      es: 'App para encontrar lugares cercanos según tu ubicación, con investigación, pruebas de usabilidad y rediseño completo.',
      en: 'An app to find nearby places based on your location, with research, usability testing and a full redesign.',
    },
    tools: ['Figma', 'Illustrator', 'Photoshop'],
    accent: '#4A40E0',
    cover: img('voyako', 'cover'),
    gallery: [
      { src: img('voyako', 'persona'), alt: { es: 'User persona e investigación', en: 'User persona and research' }, section: 'research' },
      { src: img('voyako', 'usability'), alt: { es: 'Resultados de las pruebas de usabilidad', en: 'Usability testing results' }, section: 'research' },
      { src: img('voyako', 'userflow'), alt: { es: 'User flow de la app', en: 'App user flow' }, section: 'process' },
      { src: img('voyako', 'wireframes'), alt: { es: 'Wireframes', en: 'Wireframes' }, section: 'process' },
      { src: img('voyako', 'ui'), alt: { es: 'Interfaz final', en: 'Final UI' }, section: 'design' },
      { src: img('voyako', 'screens'), alt: { es: 'Pantallas rediseñadas de la app', en: 'Redesigned app screens' }, section: 'design' },
      { src: img('voyako', 'mockup-hero'), alt: { es: 'Mockup de Voyako en iPhone 16 Pro', en: 'Voyako on an iPhone 16 Pro mockup' }, section: 'showcase', kind: 'mockup' },
      { src: img('voyako', 'mockup-pair'), alt: { es: 'Pantallas de Voyako en perspectiva', en: 'Voyako screens in perspective' }, section: 'showcase', kind: 'mockup' },
    ],
    phones: phones('voyako', 9),
  },
  {
    slug: 'secub',
    name: 'SECUB',
    year: 2025,
    category: 'product',
    role: { es: 'Branding propio · UX/UI, sistema de diseño y Frontend en equipo', en: 'Branding by me · UX/UI, design system & Frontend as a team' },
    summary: {
      es: 'Sistema de Evaluación Curricular Bonaventuriano: plataforma para medir y dar seguimiento a los resultados de aprendizaje, con dashboards por rol para administradores, vicerrectoría, decanos, directores de programa y docentes. El branding lo hice yo; el diseño UX/UI, el sistema de diseño y el frontend se hicieron en equipo.',
      en: 'Bonaventuriano Curricular Evaluation System: a platform to measure and track learning outcomes, with role-based dashboards for admins, vice-rectors, deans, program directors and teachers. I created the branding; the UX/UI, design system and frontend were built as a team.',
    },
    tools: ['Figma', 'Affinity', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Material UI', 'Motion', 'Vitest'],
    accent: '#F7851F',
    cover: img('secub', 'cover'),
    gallery: [
      { src: img('secub', 'logo'), alt: { es: 'Logotipo de SECUB', en: 'SECUB logo' }, section: 'brand' },
      { src: img('secub', 'landing-full'), alt: { es: 'Landing page de SECUB en producción', en: 'SECUB landing page in production' }, section: 'design', kind: 'page' },
      { src: img('secub', 'competency-mapping'), alt: { es: 'Mapeo de competencias de la malla curricular', en: 'Competency mapping of the curriculum' }, section: 'design', kind: 'screen' },
      { src: img('secub', 'create-cycle'), alt: { es: 'Creación de un ciclo de medición', en: 'Creating a measurement cycle' }, section: 'design', kind: 'screen' },
      { src: img('secub', 'cycle-flow'), alt: { es: 'Ciclos de medición con el avance de cada etapa', en: 'Measurement cycles with the progress of each stage' }, section: 'design', kind: 'screen' },
      { src: img('secub', 'assign-outcomes'), alt: { es: 'Asignación de resultados de aprendizaje a un curso', en: 'Assigning learning outcomes to a course' }, section: 'design', kind: 'screen' },
      { src: img('secub', 'outcome-measurement'), alt: { es: 'Medición de resultados de aprendizaje por competencia', en: 'Measuring learning outcomes by competency' }, section: 'design', kind: 'screen' },
      { src: img('secub', 'performance-levels'), alt: { es: 'Calificación de niveles de desempeño por estudiante', en: 'Grading performance levels per student' }, section: 'design', kind: 'screen' },
      { src: img('secub', 'measurement-results'), alt: { es: 'Resultados de la medición con porcentaje de cumplimiento', en: 'Measurement results with compliance rate' }, section: 'design', kind: 'screen' },
      { src: img('secub', 'improvement-plan'), alt: { es: 'Carga del plan de mejora', en: 'Uploading the improvement plan' }, section: 'design', kind: 'screen' },
      { src: img('secub', 'colors'), alt: { es: 'Sistema de diseño: colores', en: 'Design system: colors' }, section: 'design' },
      { src: img('secub', 'wireframe-dashboard'), alt: { es: 'Wireframe del dashboard con ciclos de medición (trabajo en equipo)', en: 'Dashboard wireframe with measurement cycles (team work)' }, section: 'process', kind: 'screen' },
      { src: img('secub', 'wireframe-results'), alt: { es: 'Resultados por competencia y resultado de aprendizaje (trabajo en equipo)', en: 'Results by competency and learning outcome (team work)' }, section: 'process', kind: 'screen' },
      { src: img('secub', 'wireframe-assign-ra'), alt: { es: 'Asignación de resultados de aprendizaje (trabajo en equipo)', en: 'Learning outcome assignment (team work)' }, section: 'process', kind: 'screen' },
      { src: img('secub', 'wireframe-cycles'), alt: { es: 'Creación de ciclos de medición (trabajo en equipo)', en: 'Creating measurement cycles (team work)' }, section: 'process', kind: 'screen' },
    ],
    liveUrl: 'https://secub.apps-mind.com/',
  },
  {
    slug: 'nova',
    name: 'NOVA Home OS',
    year: 2026,
    category: 'product',
    role: { es: 'UX/UI y Frontend', en: 'UX/UI & Frontend' },
    summary: {
      es: 'Sistema operativo para una casa inteligente simulada, pensado para una tablet en la pared. Las escenas, la energía, la seguridad y las automatizaciones reaccionan entre sí; tiene un asistente por comandos, clima en tiempo real y un sistema de materiales Liquid Glass. Se instala como PWA y funciona sin conexión.',
      en: 'An operating system for a simulated smart home, designed for a wall-mounted tablet. Scenes, energy, security and automations react to each other; it has a command assistant, real-time weather and a Liquid Glass material system. It installs as a PWA and works offline.',
    },
    tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'Zustand', 'Vitest', 'PWA'],
    accent: '#3BA7C8',
    cover: img('nova', 'cover'),
    gallery: [
      { src: img('nova', 'home'), alt: { es: 'Dashboard principal con el ambiente de atardecer', en: 'Main dashboard with the sunset environment' }, section: 'design' },
      { src: img('nova', 'scene-movie'), alt: { es: 'Escena Movie: luces al 15 %, persianas cerradas y clima en modo eco', en: 'Movie scene: lights at 15%, blinds closed and climate in eco mode' }, section: 'design', kind: 'screen' },
      { src: img('nova', 'assistant'), alt: { es: 'Asistente de NOVA ejecutando un comando', en: 'NOVA assistant running a command' }, section: 'design', kind: 'screen' },
      { src: img('nova', 'energy'), alt: { es: 'App de energía con el consumo en vivo por sistema', en: 'Energy app with live consumption by system' }, section: 'design', kind: 'screen' },
      { src: img('nova', 'rooms'), alt: { es: 'App de habitaciones con los dispositivos de cada espacio', en: 'Rooms app with the devices in each space' }, section: 'design', kind: 'screen' },
      { src: img('nova', 'security'), alt: { es: 'App de seguridad con alarma y puertas', en: 'Security app with alarm and doors' }, section: 'design', kind: 'screen' },
      { src: img('nova', 'automations'), alt: { es: 'Automatizaciones programadas que se ejecutan solas', en: 'Scheduled automations that run on their own' }, section: 'design', kind: 'screen' },
    ],
    liveUrl: 'https://jikyu0.github.io/NOVA-Home-OS-Dashboard/',
    repoUrl: 'https://github.com/Jikyu0/NOVA-Home-OS-Dashboard',
  },
  {
    slug: 'dgtaliza',
    name: 'Dgtaliza',
    year: 2024,
    category: 'web',
    role: { es: 'Diseño UI de landing page', en: 'Landing Page UI Design' },
    summary: {
      es: 'Landing page para una agencia de desarrollo web, apps móviles y tecnologías de vanguardia.',
      en: 'Landing page for an agency building websites, mobile apps and cutting-edge tech.',
    },
    tools: ['Figma', 'Illustrator'],
    accent: '#7B2FF7',
    cover: img('dgtaliza', 'cover'),
    gallery: [
      { src: img('dgtaliza', 'landing-full'), alt: { es: 'Landing page completa', en: 'Full landing page' }, section: 'design', kind: 'page' },
      { src: img('dgtaliza', 'mockup-laptop'), alt: { es: 'Landing de Dgtaliza en una laptop', en: 'Dgtaliza landing page on a laptop' }, section: 'showcase', kind: 'mockup' },
    ],
  },
  {
    slug: 'boxy',
    name: 'Boxy Express',
    year: 2026,
    category: 'ecommerce',
    role: { es: 'Branding y e-commerce', en: 'Branding & E-commerce' },
    summary: {
      es: 'Tienda online de productos prácticos para el día a día: identidad de marca, tienda en Shopify y creativos de producto.',
      en: 'Online store for practical everyday products: brand identity, Shopify store and product creatives.',
    },
    tools: ['Shopify', 'Affinity', 'Meta Ads'],
    accent: '#1238C9',
    cover: img('boxy', 'cover'),
    gallery: [
      { src: img('boxy', 'logo'), alt: { es: 'Logotipo de Boxy Express', en: 'Boxy Express logo' }, section: 'brand' },
      { src: img('boxy', 'categories'), alt: { es: 'Categorías de productos de la tienda', en: 'Store product categories' }, section: 'design', kind: 'tile' },
      { src: img('boxy', 'product-benefits'), alt: { es: 'Creativo de producto: beneficios', en: 'Product creative: benefits' }, section: 'design', kind: 'tile' },
      { src: img('boxy', 'product-usage'), alt: { es: 'Creativo de producto: modo de uso', en: 'Product creative: how to use' }, section: 'design', kind: 'tile' },
      { src: img('boxy', 'product-faq'), alt: { es: 'Creativo de producto: preguntas frecuentes', en: 'Product creative: FAQ' }, section: 'design', kind: 'tile' },
      { src: img('boxy', 'categories-banner'), alt: { es: 'Banner de categorías', en: 'Categories banner' }, section: 'design' },
    ],
  },
  {
    slug: 'cinthia-valenzuela',
    name: 'Cinthia Valenzuela',
    year: 2024,
    category: 'ecommerce',
    role: { es: 'Diseño web para Shopify', en: 'Web Design for Shopify' },
    summary: {
      es: 'Tienda de jeans colombianos para el mercado de EE. UU., elegante y minimalista, adaptada a Shopify.',
      en: 'An elegant, minimalist store selling Colombian jeans in the U.S. market, adapted to Shopify.',
    },
    tools: ['Figma', 'Shopify'],
    accent: '#C9A227',
    cover: img('cinthia-valenzuela', 'cover'),
    gallery: [
      { src: img('cinthia-valenzuela', 'homepage'), alt: { es: 'Página de inicio completa', en: 'Full homepage' }, section: 'design', kind: 'page' },
      { src: img('cinthia-valenzuela', 'catalog'), alt: { es: 'Catálogo de productos', en: 'Product catalog' }, section: 'design' },
      { src: img('cinthia-valenzuela', 'product-detail'), alt: { es: 'Detalle de producto', en: 'Product detail' }, section: 'design', kind: 'page' },
      { src: img('cinthia-valenzuela', 'cart'), alt: { es: 'Carrito de compras', en: 'Shopping cart' }, section: 'design' },
      { src: img('cinthia-valenzuela', 'screens'), alt: { es: 'Vista general de las pantallas', en: 'Screens overview' }, section: 'design' },
      { src: img('cinthia-valenzuela', 'mockup-laptop'), alt: { es: 'Tienda de Cinthia Valenzuela en una laptop', en: 'Cinthia Valenzuela store on a laptop' }, section: 'showcase', kind: 'mockup' },
    ],
  },
  {
    slug: 'goodheart',
    name: 'Goodheart',
    year: 2024,
    category: 'web',
    role: { es: 'Frontend (proyecto académico)', en: 'Frontend (Academic Project)' },
    summary: {
      es: 'Tienda online de collares con una experiencia visual atractiva que resalta la identidad de la marca.',
      en: 'An online necklace store with an engaging visual experience that highlights the brand identity.',
    },
    tools: ['React', 'TypeScript', 'Vite', 'CSS'],
    accent: '#E879B9',
    cover: img('goodheart', 'cover'),
    gallery: [
      { src: img('goodheart', 'screens'), alt: { es: 'Pantallas de la tienda', en: 'Store screens' }, section: 'design' },
      { src: img('goodheart', 'mockup-laptop'), alt: { es: 'Tienda Goodheart en una laptop', en: 'Goodheart store on a laptop' }, section: 'showcase', kind: 'mockup' },
    ],
    liveUrl: 'https://jikyu0.github.io/Good-heart/',
    repoUrl: 'https://github.com/Jikyu0/Good-heart',
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

/** The project that follows `slug` in the catalog, wrapping around to the first one. */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length]
}
