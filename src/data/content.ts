export type NavLink = {
  label: string;
  href: string;
};

export type ServiceTone = "blue" | "white" | "light-blue" | "navy";

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  tone: ServiceTone;
  span: "wide" | "narrow";
  icon: "apps" | "apis" | "websites" | "cloud";
};

export type ProcessStage = {
  stage: string;
  title: string;
  description: string;
  isFirst?: boolean;
};

export const siteContent = {
  brand: {
    name: "Vyom Technology",
    tagline: "Software with no ceiling.",
    footerSubtitle: "Full-stack development",
  },
  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
      { label: "Work", href: "#work" },
    ] satisfies NavLink[],
    cta: {
      label: "Start a project",
      href: "#contact",
    },
  },
  hero: {
    eyebrow: "Vyom means sky. We build without a ceiling.",
    headline: "Software with no ceiling.",
    description:
      "Your idea, running live. We design it, build it and ship it.",
    primaryCta: {
      label: "Tell us your idea",
      href: "#contact",
    },
    secondaryCta: {
      label: "See our work",
      href: "#work",
    },
    orbits: [
      {
        id: "data" as const,
        label: "Data",
        sectionName: "Process",
        radius: 90,
        orbitRadius3d: 1.9,
        planetSize: 0.16,
        speedClass: "orbit-1",
        speed3d: 0.9,
        dotAngle: 0,
        phase: 0,
        dotColor: "#F2A93B",
        tilt: 0,
        summary:
          "Reliable data models, caching, and queries structured for accuracy and speed.",
        tools: ["PostgreSQL", "MongoDB", "Redis"],
      },
      {
        id: "services" as const,
        label: "Services",
        sectionName: "Services",
        radius: 130,
        orbitRadius3d: 2.7,
        planetSize: 0.19,
        speedClass: "orbit-2",
        speed3d: -0.62,
        dotAngle: 97,
        phase: 1.7,
        dotColor: "#4F76FF",
        tilt: 0.25,
        summary:
          "Clean APIs, permissions, and server logic engineered to handle real business growth.",
        tools: ["Node.js", "Python", "Flask", "Java"],
      },
      {
        id: "interface" as const,
        label: "Interface",
        sectionName: "Intro",
        radius: 170,
        orbitRadius3d: 3.5,
        planetSize: 0.17,
        speedClass: "orbit-3",
        speed3d: 0.45,
        dotAngle: 178,
        phase: 3.1,
        dotColor: "#F4F7FB",
        tilt: -0.2,
        summary:
          "Fast, accessible web interfaces shaped around how your customers actually work.",
        tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        id: "delivery" as const,
        label: "Delivery",
        sectionName: "Contact",
        radius: 210,
        orbitRadius3d: 4.3,
        planetSize: 0.2,
        speedClass: "orbit-4",
        speed3d: -0.33,
        dotAngle: 264,
        phase: 4.6,
        dotColor: "#8FA8FF",
        tilt: 0.12,
        summary:
          "Containerized cloud deployments, monitoring, and steady support after launch.",
        tools: ["Docker", "AWS", "CI/CD"],
      },
    ],
  },
  techStack: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "Flask",
    "Java",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Docker",
    "AWS",
  ],
  services: {
    eyebrow: "Capabilities",
    heading: "One team across every layer of the product.",
    items: [
      {
        id: "web-apps",
        title: "Web applications",
        description:
          "Responsive, stateful interfaces engineered for daily workflows, customer portals, and internal tools.",
        tone: "blue",
        span: "wide",
        icon: "apps",
      },
      {
        id: "apis-backends",
        title: "APIs and backends",
        description:
          "Structured services, clean data models, and reliable integrations built to hold up under real traffic.",
        tone: "white",
        span: "narrow",
        icon: "apis",
      },
      {
        id: "business-websites",
        title: "Business websites",
        description:
          "Fast, search-ready company sites designed from scratch to explain what you do with clarity.",
        tone: "light-blue",
        span: "narrow",
        icon: "websites",
      },
      {
        id: "cloud-maintenance",
        title: "Cloud and maintenance",
        description:
          "Containerized deployments, monitoring, backups, and ongoing engineering after launch day.",
        tone: "navy",
        span: "wide",
        icon: "cloud",
      },
    ] satisfies ServiceItem[],
  },
  process: {
    eyebrow: "How we work",
    heading: "From first call to live product in five stages.",
    stages: [
      {
        stage: "Stage 1",
        title: "Discover",
        description:
          "We map your goals, users, constraints, and technical scope before writing a single line of code.",
        isFirst: true,
      },
      {
        stage: "Stage 2",
        title: "Design",
        description:
          "We define the data model, system boundaries, and interface layouts as one coherent plan.",
      },
      {
        stage: "Stage 3",
        title: "Build",
        description:
          "We ship frontend, backend, and database work in steady increments you can test directly.",
      },
      {
        stage: "Stage 4",
        title: "Launch",
        description:
          "We configure domains, TLS, containers, and checks so production release is calm and predictable.",
      },
      {
        stage: "Stage 5",
        title: "Support",
        description:
          "We stay on for updates, performance tuning, and new features as your product grows.",
      },
    ] satisfies ProcessStage[],
  },
  work: {
    eyebrow: "Case studies",
    heading: "Selected work",
  },
  whyVyom: {
    eyebrow: "Why Vyom",
    heading: "Clear engineering from first call to launch.",
    points: [
      {
        id: "one-team",
        title: "One team for the whole product",
        description:
          "Design, frontend, backend, data, and cloud move together without handoff friction.",
        icon: "team" as const,
      },
      {
        id: "working-demos",
        title: "Working demos every cycle",
        description:
          "Test real clickable software on a staging link as each milestone ships.",
        icon: "demo" as const,
      },
      {
        id: "own-code",
        title: "You own the code",
        description:
          "Clean repository access, full source code, and handover docs live in your account.",
        icon: "code" as const,
      },
      {
        id: "post-launch",
        title: "Support after launch",
        description:
          "We stay on for updates, monitoring, and new features as your business grows.",
        icon: "support" as const,
      },
    ],
  },
  buildYours: {
    eyebrow: "Interactive concepts",
    heading: "See what we could build for you.",
    industries: [
      {
        id: "Retail" as const,
        label: "Retail",
        mockupTitle: "[SAMPLE STORE] — Stock & Order Board",
        includesLine:
          "The real version connects to your inventory, POS billing, supplier reorder alerts, and customer order updates.",
      },
      {
        id: "Clinics" as const,
        label: "Clinics",
        mockupTitle: "[SAMPLE CLINIC] — Appointment Queue",
        includesLine:
          "The real version handles doctor schedules, patient reminders, digital intake notes, and reception check-ins.",
      },
      {
        id: "Schools" as const,
        label: "Schools",
        mockupTitle: "[SAMPLE SCHOOL] — Class & Task Tracker",
        includesLine:
          "The real version brings attendance, parent notices, assignment tracking, and fee records into one portal.",
      },
      {
        id: "Logistics" as const,
        label: "Logistics",
        mockupTitle: "[SAMPLE DISPATCH] — Delivery Tracker",
        includesLine:
          "The real version links driver status updates, route manifests, proof of delivery, and client tracking links.",
      },
    ],
    ctaLabel: "Build this for us",
  },
  contact: {
    eyebrow: "Start a conversation",
    heading: "Let's build what's next.",
    description:
      "Share what you are planning to build. We read every note directly and reply with clarifying questions and a rough timeline within [YOUR REPLY TIME].",
    details: [
      { label: "Email", value: "[YOUR_EMAIL@VYOMTECH.COM]" },
      { label: "Phone", value: "[YOUR PHONE NUMBER]" },
      { label: "Location", value: "Coimbatore, India" },
    ],
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@company.com",
      industryLabel: "What do you want to build?",
      industryPlaceholder: "Select an industry or product type",
      industryOptions: [
        "Retail",
        "Clinics",
        "Schools",
        "Logistics",
        "Custom web application",
        "APIs and backend platform",
      ],
      featuresLabel: "Key features you may need",
      featureOptions: [
        "User accounts",
        "Admin dashboard",
        "Online payments",
        "Booking & calendar",
        "Inventory & orders",
        "API integrations",
        "Reports & exports",
        "Cloud hosting",
      ],
      timelineLabel: "Target timeline",
      timelineOptions: ["ASAP", "1-3 months", "Just exploring"] as const,
      messageLabel: "Anything else to share? (optional)",
      messagePlaceholder: "Tell us what you are building, your timeline, and any context.",
      submitLabel: "Send message",
      submittingLabel: "Sending...",
      successMessage:
        "Message received. We will review your note and get back to you within [YOUR REPLY TIME].",
      errorMessage:
        "Something went wrong while sending your message. Please check your details and try again.",
    },
  },
} as const;
