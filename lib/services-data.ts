export interface ServiceData {
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  startingPrice: string;
  deliverables: string[];
  keyFeatures: string[];
  pricingTiers: {
    name: string;
    price: string;
    features: string[];
    cta: string;
    isPopular?: boolean;
  }[];
  process: {
    num: string;
    title: string;
    desc: string;
  }[];
}

export const servicesData: Record<string, ServiceData> = {
  "software-app-development": {
    slug: "software-app-development",
    title: "Software & App Development",
    shortDesc:
      "Custom web and mobile applications built with modern stacks for performance, scale, and great user experience.",
    fullDesc:
      "We design and build production-grade software - from sleek consumer apps to complex enterprise platforms. Every product we ship is architected for scale, built with clean code, and delivered on time. Our teams cover the full stack: frontend, backend, mobile, APIs, databases, and deployment.",
    startingPrice: "₹50,000",
    deliverables: [
      "Delivery on time",
      "Built-to-scale architecture",
      "Outcome-focused development",
    ],
    keyFeatures: [
      "React, Node.js, Python stacks",
      "API integrations & third-party services",
      "3 sprint cycles as standard",
      "Private GitHub repository",
      "Legacy system migration",
      "Flexible delivery models",
      "Mobile-first responsive design",
      "Post-launch support included",
    ],
    pricingTiers: [
      {
        name: "MVP Build",
        price: "From ₹50,000",
        features: [
          "Core feature set only",
          "React / Next.js frontend",
          "REST API backend",
          "Basic auth & dashboard",
          "Delivered in 4-6 weeks",
        ],
        cta: "Get a Quote →",
        isPopular: false,
      },
      {
        name: "Full Product",
        price: "From ₹1,50,000",
        features: [
          "Full feature development",
          "Custom UI/UX design",
          "Database design & optimization",
          "Third-party integrations",
          "3 months post-launch support",
          "Delivered in 8-12 weeks",
        ],
        cta: "Get a Quote →",
        isPopular: true,
      },
      {
        name: "Scale",
        price: "From ₹3,00,000",
        features: [
          "Enterprise-grade architecture",
          "Microservices / multi-tenant",
          "DevOps & CI/CD setup",
          "Performance & load testing",
          "Dedicated team",
          "Ongoing retainer available",
        ],
        cta: "Book a Call →",
        isPopular: false,
      },
    ],
    process: [
      { num: "01", title: "Requirements", desc: "Gather and clarify all project requirements through a detailed discovery session." },
      { num: "02", title: "Design", desc: "UI/UX wireframes and prototypes reviewed and approved before any code is written." },
      { num: "03", title: "Development", desc: "Sprint-based build with weekly demos and a private Slack channel for feedback." },
      { num: "04", title: "Launch", desc: "Full QA, deployment to production, and a knowledge-transfer session for your team." },
    ],
  },
  "web-development": {
    slug: "web-development",
    title: "Website Development",
    shortDesc:
      "Fast, beautiful, conversion-optimised websites that represent your brand and drive real results.",
    fullDesc:
      "We craft stunning, high-performance websites tailored to your brand and business goals. From marketing sites to full-featured web platforms, we deliver pixel-perfect design with rock-solid engineering - built for speed, SEO, and conversions.",
    startingPrice: "₹25,000",
    deliverables: [
      "Pixel-perfect responsive design",
      "SEO-optimised from day one",
      "Fast load times & Core Web Vitals",
    ],
    keyFeatures: [
      "Next.js / React powered",
      "Mobile-first responsive layouts",
      "CMS integration (Sanity / Contentful)",
      "Advanced on-page SEO setup",
      "Performance & Core Web Vitals",
      "Contact forms & lead capture",
      "Analytics integration",
      "Multi-revision rounds",
    ],
    pricingTiers: [
      {
        name: "Starter",
        price: "From ₹25,000",
        features: [
          "Up to 5 pages",
          "Mobile responsive design",
          "Basic SEO setup",
          "Contact form integration",
          "2 revision rounds",
          "Delivered in 2-3 weeks",
        ],
        cta: "Get a Quote →",
        isPopular: false,
      },
      {
        name: "Growth",
        price: "From ₹60,000",
        features: [
          "Up to 15 pages",
          "Custom UI/UX design",
          "CMS integration (Sanity / Contentful)",
          "Advanced SEO + sitemap",
          "Performance optimization",
          "4 revision rounds",
          "Delivered in 4-6 weeks",
        ],
        cta: "Get a Quote →",
        isPopular: true,
      },
      {
        name: "Enterprise",
        price: "From ₹1,50,000",
        features: [
          "Unlimited pages",
          "Full custom design system",
          "E-commerce or SaaS integration",
          "API integrations",
          "Priority support (3 months)",
          "Dedicated project manager",
          "Delivered in 8-12 weeks",
        ],
        cta: "Book a Call →",
        isPopular: false,
      },
    ],
    process: [
      { num: "01", title: "Discovery", desc: "We understand your brand, goals, and audience through a structured kickoff session." },
      { num: "02", title: "Design", desc: "We craft wireframes and high-fidelity mockups for your review before any code is written." },
      { num: "03", title: "Development", desc: "We build the site with clean, performant code and integrate your CMS and tools." },
      { num: "04", title: "Launch", desc: "We run QA, set up analytics, and hand over a fully working site with documentation." },
    ],
  },
  "seo-marketing": {
    slug: "seo-marketing",
    title: "SEO & Marketing Optimization",
    shortDesc:
      "Data-driven SEO and digital marketing strategies that drive qualified traffic and measurable growth.",
    fullDesc:
      "We combine technical SEO expertise with content strategy and paid media to deliver sustainable growth. Whether you're starting from scratch or scaling an existing presence, our team builds measurable digital marketing systems that keep working for you long-term.",
    startingPrice: "₹15,000/mo",
    deliverables: [
      "Keyword research & strategy",
      "Technical SEO audit & fixes",
      "Monthly performance reports",
    ],
    keyFeatures: [
      "On-page & technical SEO",
      "Keyword research & targeting",
      "Content strategy & calendar",
      "Link building campaigns",
      "Google Search Console setup",
      "Google Analytics 4 integration",
      "Conversion rate optimisation",
      "Bi-weekly performance reviews",
    ],
    pricingTiers: [
      {
        name: "Starter",
        price: "From ₹15,000/mo",
        features: [
          "On-page SEO audit & fixes",
          "8 target keywords",
          "Monthly performance report",
          "Google Search Console setup",
        ],
        cta: "Get a Quote →",
        isPopular: false,
      },
      {
        name: "Growth",
        price: "From ₹35,000/mo",
        features: [
          "Full SEO strategy",
          "25 target keywords",
          "Content calendar (4 blogs/mo)",
          "Link building (5 backlinks/mo)",
          "Bi-weekly performance calls",
        ],
        cta: "Get a Quote →",
        isPopular: true,
      },
      {
        name: "Performance",
        price: "From ₹75,000/mo",
        features: [
          "Paid ads (Google + Meta)",
          "50+ keywords",
          "Full content production",
          "Conversion rate optimization",
          "Weekly strategy calls",
          "Dedicated account manager",
        ],
        cta: "Book a Call →",
        isPopular: false,
      },
    ],
    process: [
      { num: "01", title: "Audit", desc: "Comprehensive audit of your current SEO, technical health, and competitive landscape." },
      { num: "02", title: "Strategy", desc: "We build a keyword map, content plan, and link-building strategy tailored to your goals." },
      { num: "03", title: "Execute", desc: "We implement on-page fixes, publish content, and run outreach campaigns every month." },
      { num: "04", title: "Report", desc: "Monthly transparent reporting with rankings, traffic, and conversion data - no vanity metrics." },
    ],
  },
  "mobile-app-development": {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDesc:
      "Native and cross-platform mobile apps built for iOS and Android with exceptional UX and performance.",
    fullDesc:
      "We build mobile apps that users love - smooth, fast, and beautifully designed. Using React Native and Flutter, we deliver cross-platform apps without sacrificing native performance. From MVP to full-featured apps, we handle design, development, testing, and App Store submission.",
    startingPrice: "₹75,000",
    deliverables: [
      "iOS & Android delivery",
      "App Store submission support",
      "Post-launch maintenance",
    ],
    keyFeatures: [
      "React Native & Flutter",
      "iOS & Android from one codebase",
      "Push notifications",
      "Offline-first architecture",
      "In-app purchases & subscriptions",
      "Analytics & crash reporting",
      "App Store Optimization (ASO)",
      "Post-launch support included",
    ],
    pricingTiers: [
      {
        name: "MVP",
        price: "From ₹75,000",
        features: [
          "Core screens & flows only",
          "React Native / Flutter",
          "Basic auth & user profiles",
          "iOS + Android builds",
          "Delivered in 6-8 weeks",
        ],
        cta: "Get a Quote →",
        isPopular: false,
      },
      {
        name: "Full App",
        price: "From ₹2,00,000",
        features: [
          "Full feature development",
          "Custom UI/UX design",
          "Push notifications",
          "API integration",
          "App Store submission",
          "2 months post-launch support",
        ],
        cta: "Get a Quote →",
        isPopular: true,
      },
      {
        name: "Enterprise",
        price: "From ₹4,00,000",
        features: [
          "Complex feature sets",
          "Offline-first architecture",
          "In-app purchases",
          "Analytics & crash reporting",
          "Dedicated mobile team",
          "Ongoing retainer available",
        ],
        cta: "Book a Call →",
        isPopular: false,
      },
    ],
    process: [
      { num: "01", title: "Discovery", desc: "We define user flows, features, and tech stack in a focused kickoff sprint." },
      { num: "02", title: "Design", desc: "High-fidelity interactive prototypes for every screen - reviewed before development." },
      { num: "03", title: "Development", desc: "Iterative sprint-based builds with TestFlight / Play Console previews for your team." },
      { num: "04", title: "Launch", desc: "App Store and Play Store submissions, QA sign-off, and post-launch monitoring." },
    ],
  },
  "llm-training": {
    slug: "llm-training",
    title: "Large Language Model Training",
    shortDesc:
      "Custom LLM fine-tuning and training pipelines for your business data. From dataset curation to model deployment - we build AI that actually understands your domain.",
    fullDesc:
      "We help businesses harness the full power of large language models tailored to their specific domain. From cleaning and curating your training data to fine-tuning state-of-the-art open-source models and deploying them as secure API endpoints - we handle the entire LLM lifecycle. Whether you need a customer support bot, a document intelligence system, or a specialised coding assistant, we build AI that truly understands your business.",
    startingPrice: "₹80,000",
    deliverables: [
      "Custom-trained LLM endpoint",
      "Dataset curation & cleaning",
      "Evaluation & benchmark report",
    ],
    keyFeatures: [
      "Fine-tuning on Llama, Mistral, Phi",
      "RLHF & instruction tuning",
      "RAG pipeline integration",
      "Dataset curation & augmentation",
      "Multi-GPU cloud training",
      "Secure API deployment",
      "Model evaluation & benchmarking",
      "Ongoing fine-tuning iterations",
    ],
    pricingTiers: [
      {
        name: "Foundation",
        price: "From ₹80,000",
        features: [
          "Dataset curation & cleaning",
          "Fine-tuning on existing OSS model",
          "Up to 10K training samples",
          "Evaluation & benchmark report",
          "Model delivered as API endpoint",
        ],
        cta: "Get a Quote →",
        isPopular: false,
      },
      {
        name: "Custom",
        price: "From ₹2,00,000",
        features: [
          "Full training pipeline setup",
          "Custom architecture decisions",
          "Up to 100K training samples",
          "RLHF / instruction tuning",
          "Deployed on your infra or cloud",
          "1 month of fine-tuning iterations",
        ],
        cta: "Get a Quote →",
        isPopular: true,
      },
      {
        name: "Enterprise",
        price: "From ₹5,00,000",
        features: [
          "Domain-specific pre-training",
          "Unlimited dataset scale",
          "Multi-GPU cloud training setup",
          "RAG pipeline integration",
          "Ongoing model maintenance",
          "Dedicated AI engineer",
        ],
        cta: "Book a Call →",
        isPopular: false,
      },
    ],
    process: [
      { num: "01", title: "Data Audit", desc: "We assess your existing data, identify gaps, and design a curation strategy." },
      { num: "02", title: "Pipeline Setup", desc: "We build the training pipeline, select the base model, and configure infrastructure." },
      { num: "03", title: "Train & Evaluate", desc: "We run training iterations, benchmark against your domain tasks, and iterate." },
      { num: "04", title: "Deploy", desc: "We deploy your model as a secure, scalable API endpoint with monitoring in place." },
    ],
  },
  "n8n-automation": {
    slug: "n8n-automation",
    title: "n8n Workflow Automation",
    shortDesc:
      "Business process automation with n8n - connect your apps, eliminate manual work, and let reliable workflows run your operations 24/7.",
    fullDesc:
      "We design and ship production-grade automation on n8n - the open-source workflow engine. From lead routing and CRM sync to invoicing, reporting, and AI-powered pipelines, we connect the tools your business already uses and remove the repetitive manual work in between. Self-hosted or cloud, fully owned by you, with monitoring and error handling built in.",
    startingPrice: "₹20,000",
    deliverables: [
      "Automated, monitored workflows",
      "Hours of manual work removed weekly",
      "Full ownership - no vendor lock-in",
    ],
    keyFeatures: [
      "n8n self-hosted or cloud setup",
      "400+ app & API integrations",
      "CRM, email, Slack & Sheets sync",
      "AI / LLM nodes in your workflows",
      "Webhook & scheduled triggers",
      "Error handling & retry logic",
      "Alerting & execution monitoring",
      "Documentation & team handover",
    ],
    pricingTiers: [
      {
        name: "Starter Automation",
        price: "From ₹20,000",
        features: [
          "Up to 3 workflows",
          "Core app integrations",
          "n8n cloud or shared instance",
          "Basic error alerts",
          "Delivered in 1-2 weeks",
        ],
        cta: "Get a Quote →",
        isPopular: false,
      },
      {
        name: "Business Automation",
        price: "From ₹60,000",
        features: [
          "Up to 10 workflows",
          "Self-hosted n8n setup",
          "CRM / ERP / billing sync",
          "AI-powered steps (LLM nodes)",
          "Monitoring + retry logic",
          "Delivered in 3-5 weeks",
        ],
        cta: "Get a Quote →",
        isPopular: true,
      },
      {
        name: "Automation Retainer",
        price: "From ₹40,000/mo",
        features: [
          "Unlimited workflow changes",
          "Dedicated automation engineer",
          "Scaling & performance tuning",
          "Proactive monitoring & SLAs",
          "Monthly optimisation reviews",
          "Priority support",
        ],
        cta: "Book a Call →",
        isPopular: false,
      },
    ],
    process: [
      { num: "01", title: "Process Map", desc: "We map your current workflows and pinpoint the repetitive tasks worth automating first." },
      { num: "02", title: "Design", desc: "We architect the n8n workflows, choose integrations, and define triggers and safeguards." },
      { num: "03", title: "Build & Test", desc: "We build the automations, test every edge case, and add error handling and alerts." },
      { num: "04", title: "Deploy & Monitor", desc: "We deploy to your instance, set up monitoring, and hand over documentation for your team." },
    ],
  },
  "college-student-projects": {
    slug: "college-student-projects",
    title: "College Student Projects",
    shortDesc:
      "Final-year and semester projects built properly - working code, clean documentation, and viva-ready explanations for engineering and CS students.",
    fullDesc:
      "We help college students ship projects they can actually defend. Whether it's a web app, mobile app, ML model, or an IoT/automation build, we deliver real working software with well-structured source code, a complete project report, and a walkthrough so you understand every part before your viva. Built to your college's requirements, delivered on your deadline.",
    startingPrice: "₹3,000",
    deliverables: [
      "Fully working project + source code",
      "Documentation & project report",
      "Viva prep & code walkthrough",
    ],
    keyFeatures: [
      "Web, mobile, ML & IoT projects",
      "Clean, commented source code",
      "Project report & documentation",
      "PPT / synopsis on request",
      "Code explanation & viva prep",
      "Plagiarism-free, original build",
      "Fits your college guidelines",
      "Deadline-friendly delivery",
    ],
    pricingTiers: [
      {
        name: "Mini Project",
        price: "From ₹3,000",
        features: [
          "Single-module project",
          "Working code + basic docs",
          "1 revision round",
          "Code walkthrough call",
          "Delivered in 4-7 days",
        ],
        cta: "Get a Quote →",
        isPopular: false,
      },
      {
        name: "Final-Year Project",
        price: "From ₹8,000",
        features: [
          "Full-scale major project",
          "Source code + report + PPT",
          "Web / app / ML as needed",
          "2 revision rounds",
          "Viva prep & explanation",
          "Delivered in 2-3 weeks",
        ],
        cta: "Get a Quote →",
        isPopular: true,
      },
      {
        name: "Premium + Support",
        price: "From ₹15,000",
        features: [
          "Advanced / research-grade build",
          "Deployment + live demo",
          "Detailed report & documentation",
          "Unlimited revisions till viva",
          "Priority WhatsApp support",
          "Deadline guaranteed",
        ],
        cta: "Book a Call →",
        isPopular: false,
      },
    ],
    process: [
      { num: "01", title: "Share Requirements", desc: "Send us your project topic, college guidelines, and deadline - we confirm scope and price." },
      { num: "02", title: "Build", desc: "We develop the project with clean, commented code and regular progress updates." },
      { num: "03", title: "Docs & Report", desc: "We prepare the report, documentation, and PPT/synopsis as your college needs." },
      { num: "04", title: "Handover & Viva Prep", desc: "We walk you through the code so you can confidently explain and defend it in your viva." },
    ],
  },
};

// Generate static params for known slugs
export const knownSlugs = Object.keys(servicesData);

// Fallback / get service data
export function getServiceData(slug: string): ServiceData {
  return (
    servicesData[slug] || servicesData["web-development"]
  );
}
