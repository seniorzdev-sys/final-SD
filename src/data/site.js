// Single source of truth for company details, navigation and shared copy.
// Items marked VERIFY should be confirmed by the company before launch.

export const SITE = {
  name: "Seniorz Dev",
  legalName: "Seniorz Dev",
  tagline: "Build. Innovate. Grow.",
  // VERIFY: set NEXT_PUBLIC_SITE_URL in production. Used for canonical URLs, sitemap and Open Graph.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://seniorzdev.com").replace(/\/$/, ""),
  description:
    "Seniorz Dev builds powerful websites, scalable applications, and intelligent digital solutions that help ambitious businesses innovate, grow, and lead.",
  email: "hello@seniorzdev.com",
  projectsEmail: "projects@seniorzdev.com",
  // VERIFY: this number came from the original template content and looks like a placeholder.
  phone: "+92 300 1234567",
  phoneHref: "+923001234567",
  phoneVerified: false,
  country: "Pakistan",
  countryCode: "PK",
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", children: "services" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES = [
  {
    slug: "web-development",
    headline: "Web Experiences Engineered for Performance and Growth.",
    benefits: ["Improved digital presence", "Better user experience", "Scalable technical architecture", "Search-friendly implementation", "Easier long-term maintenance"],
    cta: "Build Your Web Platform",
    icon: "Globe",
    title: "Web Development",
    wide: true,
    image: "/images/optimized/svc-web.webp",
    imageAlt: "Illustrative CRM dashboard and software development workstation",
    summary: "Fast, secure and search-friendly websites and platforms, engineered around your audience and your business model.",
    detail: "We design and develop responsive, secure and scalable web platforms that connect businesses with their customers. From corporate websites and customer portals to complex web applications, our approach combines modern engineering with intuitive digital experiences. We focus on performance, accessibility, maintainability and long-term flexibility so your website can evolve alongside your business.",
    items: ["Custom website development", "Enterprise web applications", "SaaS platforms", "CMS-powered websites", "Business portals and dashboards", "Third-party API integrations"],
  },
  {
    slug: "mobile-apps",
    headline: "Mobile Experiences Designed for Real Life.",
    benefits: ["Consistent experience across devices", "Faster path from idea to release", "Interfaces shaped by real user needs", "A foundation that is ready to evolve"],
    cta: "Build Your Mobile Application",
    icon: "Smartphone",
    title: "Mobile Application Development",
    image: "/images/optimized/svc-mobile.webp",
    imageAlt: "Illustrative mobile product mockups showing business dashboards on three smartphones",
    summary: "Reliable Android, iOS and cross-platform apps with polished interactions and dependable performance.",
    detail: "We develop mobile applications that combine intuitive interaction, dependable functionality and modern design. Our mobile solutions are built around real user needs, helping businesses deliver convenient and consistent experiences across devices. From initial product planning to deployment preparation, we focus on building applications that are practical, responsive and ready to evolve.",
    items: ["Android applications", "iOS applications", "Cross-platform mobile applications", "Mobile UI/UX implementation", "Backend and API integration", "Application maintenance"],
  },
  {
    slug: "ai-automation",
    headline: "Intelligent Technology. Smarter Business Operations.",
    benefits: ["Less manual, repetitive work", "Faster, better-informed decisions", "AI added to products you already run", "Human oversight kept where it matters"],
    cta: "Explore AI Opportunities",
    icon: "Bot",
    title: "Artificial Intelligence & Automation",
    wide: true,
    image: "/images/optimized/svc-ai.webp",
    imageAlt: "Illustrative AI agent workflow connecting a request to automated business actions",
    summary: "Practical AI integrations and automation that remove repetitive work and unlock new product capabilities.",
    detail: "We help businesses explore and implement practical artificial intelligence solutions that simplify repetitive work, improve decision-making and introduce intelligent capabilities into existing digital products. Our approach focuses on meaningful automation, responsible implementation and integration with real business processes.",
    items: ["AI-powered applications", "Intelligent business assistants", "AI API integrations", "Workflow automation", "Business process automation", "Intelligent document processing", "Custom AI agents where project requirements support them"],
  },
  {
    slug: "cloud-backend",
    headline: "Reliable Infrastructure Behind Exceptional Products.",
    benefits: ["Systems that stay dependable as usage grows", "Security considered from the first design", "Clear, documented interfaces between systems", "Cloud spend that stays under control"],
    cta: "Strengthen Your Infrastructure",
    icon: "Cloud",
    title: "Cloud & Backend Engineering",
    image: "/images/optimized/svc-cloud.webp",
    imageAlt: "Illustrative cloud monitoring workstation beside server racks",
    summary: "Well-structured APIs, data models and cloud infrastructure that scale without surprises.",
    detail: "Great digital experiences depend on strong technical foundations. We design structured backend systems, dependable APIs and scalable cloud architecture that support business operations and long-term product growth. Our engineering approach emphasizes reliability, security, maintainability and efficient resource utilization.",
    items: ["REST API development", "Database architecture", "Cloud infrastructure", "Backend application development", "Deployment pipelines", "System integration", "Performance optimization"],
  },
  {
    slug: "ui-ux-design",
    headline: "Beautiful Experiences. Designed With Purpose.",
    benefits: ["Fewer costly changes during development", "Interfaces people understand instantly", "A consistent visual identity across products", "Prototypes you can test before building"],
    cta: "Design Your Digital Experience",
    icon: "PencilRuler",
    title: "UI/UX & Product Design",
    image: "/images/optimized/svc-uiux.webp",
    imageAlt: "Illustrative product design workstation with mobile prototypes and wireframes",
    summary: "Research-led product design that turns complex ideas into interfaces people understand instantly.",
    detail: "We transform complex product requirements into simple, intuitive and visually refined digital experiences. Our design process begins with understanding users and business objectives, ensuring every interface has a meaningful purpose. From research and wireframing to interactive prototypes and design systems, we create experiences that balance usability with a strong visual identity.",
    items: ["User research", "Product strategy", "User journey mapping", "Wireframing", "High-fidelity interface design", "Interactive prototyping", "Design systems"],
  },
  {
    slug: "e-commerce",
    headline: "Digital Commerce Built Around Your Customers.",
    benefits: ["Smoother path from browsing to purchase", "Day-to-day operations in one place", "Payment and shipping options that fit your market", "Faster pages that keep shoppers engaged"],
    cta: "Launch Your Online Store",
    icon: "ShoppingCart",
    title: "E-Commerce Development",
    image: "/images/optimized/svc-ecom.webp",
    imageAlt: "Illustrative online storefront and inventory management dashboard",
    summary: "Online stores built to convert: fast catalogues, smooth checkout and integrations that fit how you sell.",
    detail: "We create modern e-commerce experiences that simplify online shopping and support efficient business operations. From product discovery and checkout experiences to inventory and payment integrations, our solutions are designed around how customers browse, evaluate and purchase products.",
    items: ["Custom online stores", "E-commerce platform development", "Product catalogue management", "Shopping cart and checkout", "Payment gateway integration", "Inventory and order management", "Store performance optimization"],
  },
  {
    slug: "seo-digital-marketing",
    headline: "Build Visibility. Reach the Right Audience.",
    benefits: ["Easier discovery by the right audience", "Technical foundations search engines can read", "Reporting that shows what is working", "Marketing connected to the product itself"],
    cta: "Grow Your Digital Presence",
    icon: "TrendingUp",
    title: "SEO & Digital Marketing",
    image: "/images/optimized/svc-seo.webp",
    imageAlt: "Illustrative search marketing dashboard with traffic and conversion charts",
    summary: "Search and marketing work that helps the products we build get found, understood and chosen.",
    detail: "A successful digital product deserves to be discovered. We help businesses strengthen their online presence through structured search optimization, thoughtful content and performance-focused digital marketing. Our approach connects technical improvements with audience insights to support meaningful and measurable digital growth.",
    items: ["Technical SEO", "On-page SEO", "Content optimization", "Keyword research", "Digital marketing strategy", "Analytics and performance reporting", "Conversion-focused improvements"],
  },
];

export const WHY_US = [
  {
    title: "Business-first engineering",
    text: "We begin with your goals and constraints, then choose the simplest technology that serves them, not the most fashionable one.",
  },
  {
    title: "Transparent collaboration",
    text: "Clear scopes, regular updates and direct access to the people building your product. No surprises, no black boxes.",
  },
  {
    title: "Modern engineering standards",
    text: "Clean, tested, well-structured code on current tooling, so your product stays fast, secure and easy to extend.",
  },
  {
    title: "Built to grow with you",
    text: "Architecture and design decisions that leave room for new features, more users and a larger team.",
  },
  {
    title: "Quality at every milestone",
    text: "Regular reviews, practical testing and clear acceptance criteria help keep your product aligned with its requirements from the first prototype to release.",
  },
];

// VERIFY: confirm these reflect the stack the team actually delivers with.
export const TECH = [
  { group: "Web & frontend", items: ["React", "Next.js", "JavaScript", "TypeScript", "HTML & CSS", "WordPress"] },
  { group: "Mobile", items: ["Android", "iOS", "Cross-platform frameworks"] },
  { group: "Backend & data", items: ["Node.js", "REST APIs", "PostgreSQL", "MongoDB"] },
  { group: "Cloud & delivery", items: ["AWS", "Azure", "Google Cloud", "Docker", "CI/CD"] },
  { group: "AI & automation", items: ["LLM integrations", "Workflow automation", "Data pipelines"] },
  { group: "Design", items: ["Figma", "Design systems", "Prototyping"] },
];

export const PROCESS = [
  {
    title: "Discover",
    text: "We learn your business, users and constraints, then agree on goals, scope and what success looks like.",
  },
  {
    title: "Design",
    text: "Structure, wireframes and interface design shaped into a prototype you can react to early.",
  },
  {
    title: "Build",
    text: "Iterative development in short cycles with working software you can review along the way.",
  },
  {
    title: "Launch",
    text: "Thorough testing, performance tuning and a controlled release with monitoring in place.",
  },
  {
    title: "Grow",
    text: "Ongoing support, measurement and improvement as your users and ambitions grow.",
  },
];

export const COLLABORATION = [
  {
    title: "Project-based",
    text: "A defined scope, timeline and deliverables for launches, redesigns and new products.",
  },
  {
    title: "Ongoing partnership",
    text: "Continuous design, development and optimisation for teams that ship regularly.",
  },
  {
    title: "Consulting & audits",
    text: "Independent reviews of architecture, performance, UX or SEO with a clear action plan.",
  },
];

// Seniorz Dev interface concepts (branded designs from the studio's own assets).
// These are NOT client projects, so they are labelled "Concept preview" everywhere.
// Replace or extend with verified case studies when available.
export const PROJECTS = [
  {
    slug: "dashboard-concept",
    approach: "Design approach: prioritize key indicators, group related metrics, and make recent activity easy to scan. A production version would require data integrations, access controls and usability testing.",
    kind: "browser",
    title: "Business dashboard",
    category: "Web application",
    image: "/images/optimized/proj-dashboard.webp",
    imageAlt: "Seniorz Dev analytics dashboard concept with sales charts and project statistics",
    text: "An analytics dashboard concept that brings sales trends, targets and recent activity into one clear workspace, helping teams explore performance and prioritise decisions.",
  },
  {
    slug: "website-concept",
    approach: "Design approach: build a consistent visual system, organize content around visitor needs, and give each page a clear next action. A production version would include accessibility and conversion testing.",
    kind: "browser",
    title: "Brand website",
    category: "Corporate website",
    image: "/images/optimized/proj-restaurant.webp",
    imageAlt: "Concept of a multi-page website shown across several screens",
    text: "A multi-page brand website concept with consistent visual storytelling, clear navigation and purposeful calls to action, designed to help visitors understand offerings and take the next step.",
  },
  {
    slug: "mobile-app-concept",
    approach: "Design approach: simplify search, present comparable options, and keep booking steps focused. A production version would require live inventory, payment and booking integrations.",
    kind: "device",
    title: "Travel booking app",
    category: "Mobile application",
    image: "/images/optimized/proj-travel.webp",
    imageAlt: "Three mobile app screens for searching and booking flights",
    text: "A mobile travel booking concept that guides users from flight search to comparison and ticket selection, reducing complexity through clear information hierarchy and focused interactions.",
  },
];

export const VALUES = [
  { title: "Craft", text: "We care about details users feel but rarely notice: speed, clarity, resilience." },
  { title: "Honesty", text: "Plain-spoken estimates, candid trade-offs and no inflated promises." },
  { title: "Ownership", text: "We treat your product as if it were ours, and we stay accountable after launch." },
  { title: "Curiosity", text: "We keep learning, so the solutions we recommend are current and well-judged." },
];
