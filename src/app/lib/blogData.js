export const blogPosts = [
  {
    slug: 'nextjs-seo-complete-guide',
    title: 'The Complete Next.js SEO Guide for 2025',
    description: 'Everything you need to know about implementing technical SEO in a Next.js 14+ application — metadata API, sitemaps, structured data, and Core Web Vitals.',
    category: 'SEO',
    readTime: '8 min read',
    date: 'December 2025',
    dateISO: '2025-12-01',
    featured: true,
    content: [
      {
        type: 'intro',
        text: "Next.js 14 ships with the most powerful SEO toolkit of any React framework. But most developers use only 10% of it. This guide covers everything — from the Metadata API to dynamic sitemaps, JSON-LD structured data, and Core Web Vitals — with real code you can copy directly into your project."
      },
      {
        type: 'h2',
        text: '1. The Metadata API: Your Foundation'
      },
      {
        type: 'p',
        text: "The App Router's Metadata API replaces the old `next/head` pattern with a cleaner, type-safe alternative. Export a `metadata` object from any `page.js` or `layout.js`:"
      },
      {
        type: 'code',
        lang: 'js',
        text: `// app/about/page.js
export const metadata = {
  title: 'About Sahil Chaurasiya – Full-Stack Developer',
  description: 'Freelance Full-Stack Developer from Bhopal, India. Next.js, React, Node.js.',
  alternates: {
    canonical: 'https://yoursite.com/about',
  },
  openGraph: {
    title: 'About Sahil Chaurasiya',
    description: 'Freelance Full-Stack Developer from Bhopal, India.',
    url: 'https://yoursite.com/about',
    images: [{ url: '/og-about.png', width: 1200, height: 630 }],
  },
};`
      },
      {
        type: 'h2',
        text: '2. Dynamic Metadata with generateMetadata()'
      },
      {
        type: 'p',
        text: 'For dynamic routes like blog posts and project pages, use `generateMetadata()` to generate metadata based on fetched data:'
      },
      {
        type: 'code',
        lang: 'js',
        text: `// app/blog/[slug]/page.js
export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.dateISO,
    },
  };
}`
      },
      {
        type: 'h2',
        text: '3. Dynamic Sitemaps'
      },
      {
        type: 'p',
        text: 'Skip the static sitemap.xml. Next.js can generate it dynamically so it always stays current with your content:'
      },
      {
        type: 'code',
        lang: 'js',
        text: `// app/sitemap.js
export default async function sitemap() {
  const posts = await getAllPosts();
  const postUrls = posts.map((p) => ({
    url: \`https://yoursite.com/blog/\${p.slug}\`,
    lastModified: p.dateISO,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    { url: 'https://yoursite.com', priority: 1 },
    { url: 'https://yoursite.com/about', priority: 0.8 },
    { url: 'https://yoursite.com/services', priority: 0.9 },
    ...postUrls,
  ];
}`
      },
      {
        type: 'h2',
        text: '4. JSON-LD Structured Data'
      },
      {
        type: 'p',
        text: 'Rich snippets in Google search results come from JSON-LD. Add a Person schema to your root layout and Article schema to blog posts. This is what gives you knowledge panels and article carousels in search results.'
      },
      {
        type: 'h2',
        text: '5. Core Web Vitals That Actually Matter'
      },
      {
        type: 'p',
        text: 'LCP, CLS, and FID are the three metrics Google measures. For Next.js: use `next/image` for all images (never `<img>`), load Google Fonts with `next/font` (eliminates render-blocking), and add `loading="lazy"` to below-the-fold content. These three changes alone typically improve Lighthouse scores by 15-20 points.'
      },
    ]
  },
  {
    slug: 'mern-stack-architecture',
    title: 'Scalable MERN Stack Architecture Patterns',
    description: 'How to structure a production-ready MERN application with proper separation of concerns, error handling, authentication, and MongoDB schema design.',
    category: 'Full Stack',
    readTime: '10 min read',
    date: 'November 2025',
    dateISO: '2025-11-15',
    featured: true,
    content: [
      {
        type: 'intro',
        text: "Most MERN tutorials show you how to build a to-do app. This guide shows you how to structure an application that can scale to thousands of users without becoming a maintenance nightmare."
      },
      {
        type: 'h2',
        text: '1. Folder Structure That Scales'
      },
      {
        type: 'code',
        lang: 'bash',
        text: `backend/
├── src/
│   ├── controllers/   # Request handlers (thin layer)
│   ├── services/      # Business logic
│   ├── models/        # Mongoose schemas
│   ├── middleware/    # Auth, validation, error handling
│   ├── routes/        # Express routers
│   ├── utils/         # Helpers, constants
│   └── app.js
├── .env
└── server.js`
      },
      {
        type: 'h2',
        text: '2. The Controller-Service Pattern'
      },
      {
        type: 'p',
        text: 'Controllers handle HTTP concerns (request parsing, response formatting). Services handle business logic. This separation makes your code testable and reusable. A controller should never touch the database directly — that belongs in the service layer.'
      },
      {
        type: 'h2',
        text: '3. Centralized Error Handling'
      },
      {
        type: 'code',
        lang: 'js',
        text: `// middleware/errorHandler.js
export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

// Wrap async controllers
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);`
      },
      {
        type: 'h2',
        text: '4. MongoDB Schema Design Principles'
      },
      {
        type: 'p',
        text: 'The golden rule: structure your data the way your application reads it, not the way it logically relates. Embed when data is read together and small. Reference when data is large, updated independently, or shared across entities. For a social network, embed post likes count but reference the author.'
      },
    ]
  },
  {
    slug: 'nextjs-performance-optimization',
    title: 'Next.js Performance: Achieving 95+ Lighthouse Scores',
    description: 'Practical techniques for optimizing Next.js applications — image optimization, font loading, bundle splitting, and measuring what matters.',
    category: 'Performance',
    readTime: '7 min read',
    date: 'November 2025',
    dateISO: '2025-11-01',
    featured: false,
    content: [
      {
        type: 'intro',
        text: "A 100ms delay in page load reduces conversions by 7%. This guide covers the specific Next.js optimizations that moved my portfolio Lighthouse score from 72 to 97."
      },
      {
        type: 'h2',
        text: '1. Images: The Biggest Win'
      },
      {
        type: 'p',
        text: 'Replace every `<img>` tag with `next/image`. It automatically handles WebP conversion, responsive srcsets, lazy loading, and CLS prevention with the `width`/`height` props. For hero images, add `priority` to preload them — this directly improves LCP.'
      },
      {
        type: 'h2',
        text: '2. Fonts Without Layout Shift'
      },
      {
        type: 'code',
        lang: 'js',
        text: `// app/layout.js
import { Syne } from 'next/font/google';

const syne = Syne({
  subsets: ['latin'],
  display: 'swap',      // Prevents invisible text flash
  variable: '--font-syne',
  preload: true,
});`
      },
      {
        type: 'h2',
        text: '3. Dynamic Imports for Heavy Components'
      },
      {
        type: 'p',
        text: 'Three.js scenes, chart libraries, and rich text editors should never be in your initial bundle. Use `dynamic()` with `ssr: false` for client-only components that are not above the fold.'
      },
    ]
  },
  {
    slug: 'jwt-authentication-nodejs',
    title: 'JWT Authentication in Node.js: A Production Guide',
    description: 'Build a secure, production-ready JWT authentication system with refresh tokens, role-based access control, and proper security practices.',
    category: 'Backend',
    readTime: '9 min read',
    date: 'October 2025',
    dateISO: '2025-10-20',
    featured: false,
    content: [
      {
        type: 'intro',
        text: "JWTs are everywhere, but most implementations have security holes. This guide covers access tokens, refresh tokens, httpOnly cookies, and RBAC — the patterns I use in every production application."
      },
      {
        type: 'h2',
        text: '1. Access Token + Refresh Token Pattern'
      },
      {
        type: 'p',
        text: 'Short-lived access tokens (15 minutes) + long-lived refresh tokens (7 days) stored in httpOnly cookies. The access token travels in memory (never localStorage), the refresh token in a secure cookie. This prevents XSS theft of tokens while keeping the user logged in.'
      },
    ]
  },
  {
    slug: 'mongodb-schema-design',
    title: 'MongoDB Schema Design: Embed vs Reference',
    description: 'When to embed documents and when to use references in MongoDB. Real examples from production applications.',
    category: 'Database',
    readTime: '6 min read',
    date: 'October 2025',
    dateISO: '2025-10-05',
    featured: false,
    content: [
      {
        type: 'intro',
        text: "The most common MongoDB mistake: applying relational database thinking to a document database. Here's the mental model that makes schema decisions obvious."
      },
      {
        type: 'h2',
        text: 'The One Rule That Covers 80% of Cases'
      },
      {
        type: 'p',
        text: 'If you always access B when you access A, embed B in A. If you sometimes access B independently, reference it. A blog post always shows its author name — embed the name (not the full author). An author has many posts — reference from posts to author.'
      },
    ]
  },
  {
    slug: 'freelance-web-developer-guide',
    title: 'How I Started Freelancing as a Web Developer in India',
    description: 'My honest experience starting freelance web development — finding clients, pricing projects, managing expectations, and building a reputation.',
    category: 'Career',
    readTime: '5 min read',
    date: 'September 2025',
    dateISO: '2025-09-10',
    featured: false,
    content: [
      {
        type: 'intro',
        text: "Six months ago I had zero freelance clients. Now I've delivered 3+ projects and my portfolio ranks on the first page of Google. Here's what actually worked."
      },
      {
        type: 'h2',
        text: '1. Your Portfolio IS Your Pitch'
      },
      {
        type: 'p',
        text: 'Before I applied anywhere, I built a portfolio that demonstrated exactly what I could build — not toy projects, but real applications with real use cases. The SISTec alumni platform and Sheetal Academy website became my proof of work. Clients buy outcomes, not code.'
      },
      {
        type: 'h2',
        text: '2. Niche Down Early'
      },
      {
        type: 'p',
        text: 'Generalists compete on price. Specialists compete on expertise. I positioned as a "Next.js + SEO developer" — a specific combination that small business owners and startups actively search for. This single positioning change improved my conversion rate dramatically.'
      },
    ]
  },
];

export function getPostBySlug(slug) {
  return blogPosts.find((p) => p.slug === slug) || null;
}

export function getAllSlugs() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}
