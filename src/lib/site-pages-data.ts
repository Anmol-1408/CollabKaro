export type ContentSection = {
  title: string;
  body: string;
};

export const aboutUsPageData = {
  eyebrow: "About Us",
  title:
    "CollabKaro is built for brands that want creative and growth under one roof.",
  description:
    "We combine strategy, design, development, social media, and offline activation to help businesses grow with clarity. Our team focuses on practical execution, measurable outcomes, and creative that fits your audience.",
  highlights: [
    {
      title: "Our Mission",
      body:
        "Build marketing and digital systems that help ambitious businesses get consistent leads, stronger brand recall, and long-term customer trust.",
    },
    {
      title: "Our Approach",
      body:
        "Strategy first, production second, optimization always. Every project starts with goals and ends with reporting, so clients always know what is working.",
    },
  ],
};

export const partnershipsPageData = {
  eyebrow: "Partnerships",
  title: "Partner with CollabKaro to create more value for your clients.",
  description:
    "We collaborate with agencies, consultants, and platforms that want dependable execution in web, creative, and marketing services.",
  plans: [
    {
      title: "Referral Partner",
      summary:
        "For consultants and creators who refer clients to CollabKaro.",
      benefits: [
        "Transparent referral commission",
        "Dedicated account manager",
        "Co-branded pitch support",
      ],
    },
    {
      title: "White-Label Partner",
      summary: "For agencies that need production support across service lines.",
      benefits: [
        "Private delivery workflows",
        "Priority production queue",
        "Flexible monthly capacity",
      ],
    },
    {
      title: "Technology Partner",
      summary: "For tools and platforms that integrate with our client stack.",
      benefits: [
        "Joint go-to-market opportunities",
        "Pilot campaign collaboration",
        "Shared case studies",
      ],
    },
  ],
  cta: {
    title: "Ready to explore a partnership?",
    description:
      "Tell us about your model and goals. We will share a collaboration structure that fits your team and delivery needs.",
    label: "Contact Partnerships Team",
    href: "/contact-us",
  },
};

export const blogPageData = {
  eyebrow: "Blog",
  title: "Insights on creative, growth, and digital execution.",
  description:
    "Fresh perspectives from the CollabKaro team on what is working across web, branding, social media, and offline campaigns.",
  readMoreLabel: "Read Article",
};

export const helpCenterPageData = {
  eyebrow: "Help Center",
  title: "Answers to common questions.",
  description: "If you need direct support, our team is one message away.",
  faqs: [
    {
      question: "How quickly can a project start?",
      answer:
        "Most projects can start within 3 to 7 business days after scope confirmation and initial payment.",
    },
    {
      question: "Do you work on one-time and retainer projects?",
      answer:
        "Yes. We support both one-time execution projects and monthly retainers based on your growth goals.",
    },
    {
      question: "How do you report campaign performance?",
      answer:
        "We provide periodic reports with channel performance, spend summary, creative insights, and next-step recommendations.",
    },
    {
      question: "Can you handle both online and offline marketing?",
      answer:
        "Yes. Our team covers social media, website, content, and local/offline campaigns as a unified plan.",
    },
  ],
  cta: {
    title: "Still need help?",
    description:
      "Share your requirement and we will recommend the best next step.",
    label: "Contact Support",
    href: "/contact-us",
  },
};

export const customerStoriesPageData = {
  eyebrow: "Customer Stories",
  title: "Real outcomes delivered for growing brands.",
  description:
    "See how CollabKaro helped clients improve lead flow, strengthen brand presence, and launch campaigns that drive measurable results.",
  stories: [
    {
      client: "UrbanNest Interiors",
      service: "Web Development + SEO",
      outcome:
        "Increased qualified inbound inquiries by 62% in 3 months after launching a conversion-focused website.",
    },
    {
      client: "FitFuel Studio",
      service: "Social Media Marketing",
      outcome:
        "Grew Instagram reach 3.4x and improved monthly class sign-ups through short-form content and local ad campaigns.",
    },
    {
      client: "BloomCart Retail",
      service: "Offline Marketing",
      outcome:
        "Executed local event promotions and print activations that generated a 28% increase in walk-in traffic.",
    },
  ],
  cta: {
    title: "Want a similar growth story?",
    description:
      "Share your business goals and we will propose a clear plan with channels, timelines, and expected outcomes.",
    label: "Start Your Project",
    href: "/contact-us",
  },
};

export const termsOfServicePageData = {
  title: "Terms of Service",
  lastUpdated: "April 4, 2026",
  sections: [
    {
      title: "1. Scope of Services",
      body:
        "CollabKaro provides digital and marketing services including web development, design, social media marketing, photography and videography, and offline marketing. The exact scope, timeline, and deliverables are defined in each signed proposal.",
    },
    {
      title: "2. Client Responsibilities",
      body:
        "Clients must provide timely approvals, required assets, and factual business information. Delays in feedback or approvals may impact delivery dates.",
    },
    {
      title: "3. Payments",
      body:
        "Payment terms, billing milestones, and accepted methods are stated in the commercial proposal. Work may be paused if scheduled payments are delayed beyond the agreed due date.",
    },
    {
      title: "4. Intellectual Property",
      body:
        "Upon full payment, final approved deliverables are assigned to the client unless otherwise noted. Pre-existing tools, frameworks, and internal methods remain the property of CollabKaro.",
    },
    {
      title: "5. Limitation of Liability",
      body:
        "CollabKaro is not liable for indirect, incidental, or consequential losses. Total liability is limited to fees paid for the specific service under dispute.",
    },
  ] as ContentSection[],
};

export const privacyPolicyPageData = {
  title: "Privacy Policy",
  lastUpdated: "April 4, 2026",
  sections: [
    {
      title: "Information We Collect",
      body:
        "We collect information you provide through forms, calls, and project communication, including your name, business details, contact information, and campaign requirements.",
    },
    {
      title: "How We Use Information",
      body:
        "We use data to communicate with you, provide services, process payments, improve service quality, and share relevant updates related to your projects.",
    },
    {
      title: "Data Sharing",
      body:
        "We do not sell personal information. We may share limited data with trusted vendors or service providers only when needed to deliver contracted services.",
    },
    {
      title: "Data Security",
      body:
        "We maintain administrative and technical safeguards to protect your information, though no method of electronic storage or transmission is fully risk-free.",
    },
    {
      title: "Contact",
      body:
        "For privacy questions or data access requests, contact us at hello@collabkaro.com.",
    },
  ] as ContentSection[],
};

export const refundPolicyPageData = {
  title: "Refund Policy",
  lastUpdated: "April 4, 2026",
  sections: [
    {
      title: "Project-Based Services",
      body:
        "Advance payments for reserved project capacity are generally non-refundable once planning and resource allocation begin. Partial refunds may be considered only for work not started.",
    },
    {
      title: "Retainers",
      body:
        "Monthly retainers are billed for availability and active support. Unused hours or deliverable slots do not automatically carry forward unless stated in your agreement.",
    },
    {
      title: "Cancellation",
      body:
        "Cancellation requests must be sent in writing. Work completed up to the cancellation date will be billed and deducted before any refund is processed.",
    },
    {
      title: "Refund Timeline",
      body:
        "Approved refunds are processed within 7 to 14 business days to the original payment method, subject to banking timelines.",
    },
    {
      title: "Support",
      body:
        "For billing or refund queries, please write to hello@collabkaro.com.",
    },
  ] as ContentSection[],
};
