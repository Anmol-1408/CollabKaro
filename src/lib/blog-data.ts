export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  readTime: string;
  category: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-local-brands-should-approach-social-media",
    title: "How Local Brands Should Approach Social Media in 2026",
    excerpt:
      "A practical framework to plan, publish, and optimize social content that converts attention into real leads.",
    author: "CollabKaro Team",
    publishedAt: "2026-03-21",
    readTime: "6 min read",
    category: "Social Media",
    content: [
      "Most local businesses fail on social because they post without a clear conversion path. Your first objective is simple: connect each content theme to one business offer.",
      "Use a three-bucket content model. Bucket one builds trust through education. Bucket two builds proof through testimonials and case snapshots. Bucket three drives action through offers and direct response creatives.",
      "Review performance weekly, not monthly. Track saves, shares, profile visits, and enquiry starts. Those are stronger leading indicators than likes for local growth.",
    ],
  },
  {
    slug: "website-checklist-for-service-businesses",
    title: "Website Checklist for Service Businesses",
    excerpt:
      "The landing page, trust, and speed fundamentals every service business site should have before running ads.",
    author: "CollabKaro Team",
    publishedAt: "2026-02-11",
    readTime: "5 min read",
    category: "Web Development",
    content: [
      "Your website should answer three questions in the first screen: what you do, who you help, and what action to take next.",
      "Add trust sections early. Place client logos, testimonial snippets, and outcomes near your primary call to action.",
      "Performance matters. A slow homepage reduces conversions before your pitch even starts. Optimize media, limit blocking scripts, and test mobile speed first.",
    ],
  },
  {
    slug: "offline-marketing-that-still-works",
    title: "Offline Marketing Tactics That Still Work",
    excerpt:
      "Print, events, and local partnerships are still powerful when paired with measurable follow-up systems.",
    author: "CollabKaro Team",
    publishedAt: "2026-01-08",
    readTime: "4 min read",
    category: "Offline Marketing",
    content: [
      "Offline marketing is strongest when every touchpoint points back to a trackable digital action, like a dedicated landing page or QR-driven offer.",
      "For events, design one clear message and one clear offer. Avoid broad messaging. Specificity improves recall and response.",
      "Partner activations with nearby businesses can lower acquisition costs while improving brand visibility in high-intent local zones.",
    ],
  },
];

export function getAllPosts() {
  return [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
