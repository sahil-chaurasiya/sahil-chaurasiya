export const blogPosts = [
  {
    slug: 'nextjs-seo-complete-guide',
    title: 'The Complete Next.js SEO Guide for 2025',
    description: 'Everything you need to know about implementing technical SEO in a Next.js 14+ application — metadata API, sitemaps, structured data, and Core Web Vitals.',
    category: 'SEO',
    readTime: '12 min read',
    date: 'March 2026',
    dateISO: '2026-03-01',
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
        text: "The App Router's Metadata API replaces the old `next/head` pattern with a cleaner, type-safe alternative. Export a `metadata` object from any `page.js` or `layout.js`. One thing most people miss: always set a `metadataBase` in your root layout, or all relative image URLs in OpenGraph will silently break in production."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// app/layout.js — root layout sets the base
export const metadata = {
  metadataBase: new URL('https://yoursite.com'), // required!
  title: {
    default: 'Sahil Chaurasiya – Full-Stack Developer',
    template: '%s | Sahil Chaurasiya', // appended to child pages
  },
  description: 'Freelance Full-Stack Developer from Bhopal, India.',
};

// app/about/page.js — child page
export const metadata = {
  title: 'About', // becomes "About | Sahil Chaurasiya"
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
        text: 'For dynamic routes like blog posts and project pages, use `generateMetadata()` to generate metadata based on fetched data. A gotcha here: always handle the case where the content is not found — returning an empty object prevents Next.js from crashing, but you should return a proper title so the 404 page is also well-labeled in browser tabs.'
      },
      {
        type: 'code',
        lang: 'js',
        text: `// app/blog/[slug]/page.js
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: 'Post Not Found' }; // don't just return {}
  }

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: \`https://yoursite.com/blog/\${slug}\` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.dateISO,
      authors: ['Sahil Chaurasiya'],
      images: [{ url: '/og-blog.png', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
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
        text: 'Skip the static sitemap.xml — it goes stale every time you add a page. Next.js generates it at build time from a single file. The `priority` field is largely ignored by Google now, but `changeFrequency` and `lastModified` still influence crawl scheduling. Set `lastModified` to the actual last-edited date on blog posts, not just today.'
      },
      {
        type: 'code',
        lang: 'js',
        text: `// app/sitemap.js
import { blogPosts } from './lib/blogData';

export default function sitemap() {
  const postUrls = blogPosts.map((p) => ({
    url: \`https://yoursite.com/blog/\${p.slug}\`,
    lastModified: new Date(p.dateISO),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    { url: 'https://yoursite.com', lastModified: new Date(), priority: 1 },
    { url: 'https://yoursite.com/about', priority: 0.8 },
    { url: 'https://yoursite.com/services', priority: 0.9 },
    { url: 'https://yoursite.com/blog', priority: 0.8 },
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
        text: "Rich snippets in Google search results come from JSON-LD. There are two schemas that matter most for a developer portfolio: `Person` (for your root layout — this powers the knowledge panel) and `Article` (for blog posts — enables article carousels). Inject them as inline `<script>` tags; Next.js does not do this automatically."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// app/layout.js — Person schema for your root layout
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sahil Chaurasiya',
  url: 'https://yoursite.com',
  jobTitle: 'Full-Stack Developer',
  sameAs: [
    'https://github.com/yourusername',
    'https://linkedin.com/in/yourusername',
  ],
};

// In your JSX:
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(personSchema).replace(/</g, '\\u003c'),
  }}
/>

// app/blog/[slug]/page.js — Article schema per post
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: post.title,
  description: post.description,
  datePublished: post.dateISO,
  author: { '@type': 'Person', name: 'Sahil Chaurasiya' },
};`
      },
      {
        type: 'h2',
        text: '5. robots.txt — Simple but Often Wrong'
      },
      {
        type: 'p',
        text: "Most people write a static `robots.txt` and forget about it. Next.js lets you generate it programmatically the same way as the sitemap. The most common mistake: accidentally blocking the `/api/` routes that your own pages depend on, or disallowing CSS/JS files which prevents Googlebot from rendering your pages correctly."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// app/robots.js
export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/dashboard/'], // block private routes
      },
    ],
    sitemap: 'https://yoursite.com/sitemap.xml',
  };
}`
      },
      {
        type: 'h2',
        text: '6. Core Web Vitals That Actually Matter'
      },
      {
        type: 'p',
        text: "LCP, CLS, and INP are the three metrics Google measures in 2026 (INP replaced FID). For Next.js: use `next/image` for all images (never a bare `<img>`), load Google Fonts through `next/font` to eliminate render-blocking, and never render large layout shifts by always reserving space for images and embeds. These three changes alone typically improve Lighthouse scores by 15–20 points."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// Good — next/image handles everything
import Image from 'next/image';

<Image
  src="/hero.png"
  alt="Hero image"
  width={1200}
  height={630}
  priority          // preloads LCP image
  placeholder="blur" // prevents CLS during load
  blurDataURL="..."
/>

// Bad — bare <img> kills your Lighthouse score
<img src="/hero.png" alt="Hero" />`
      },
      {
        type: 'h2',
        text: '7. Canonical URLs — The Detail Most Devs Skip'
      },
      {
        type: 'p',
        text: "If your site is accessible on both `www.yoursite.com` and `yoursite.com`, or if you share blog posts on both your site and Medium, Google sees them as duplicate content and splits your ranking signals. Always set a canonical URL on every page. In Next.js, put it in the `alternates` field of your metadata object. This single fix has meaningfully improved rankings for pages that had duplicate traffic."
      },
    ]
  },
  {
    slug: 'mern-stack-architecture',
    title: 'Scalable MERN Stack Architecture Patterns',
    description: 'How to structure a production-ready MERN application with proper separation of concerns, error handling, authentication, and MongoDB schema design.',
    category: 'Full Stack',
    readTime: '14 min read',
    date: 'November 2025',
    dateISO: '2025-11-15',
    featured: true,
    content: [
      {
        type: 'intro',
        text: "Most MERN tutorials show you how to build a to-do app. This guide shows you how to structure an application that can scale to thousands of users without becoming a maintenance nightmare — based on patterns I used building the SISTec Alumni Platform."
      },
      {
        type: 'h2',
        text: '1. Folder Structure That Scales'
      },
      {
        type: 'p',
        text: "The goal of folder structure is to make the codebase navigable by someone who has never seen it before. Group by feature, not by file type. `controllers/` and `routes/` are fine when you have 3 endpoints — they become chaos at 30. Instead, once a domain grows, move toward feature folders."
      },
      {
        type: 'code',
        lang: 'bash',
        text: `backend/
├── src/
│   ├── controllers/   # Request handlers (thin — no business logic)
│   ├── services/      # All business logic lives here
│   ├── models/        # Mongoose schemas
│   ├── middleware/    # Auth, validation, rate limiting, errors
│   ├── routes/        # Express routers (just wiring)
│   ├── utils/         # Pure helpers, constants, formatters
│   ├── config/        # DB connection, env validation
│   └── app.js         # Express setup, middleware registration
├── .env
└── server.js          # Entry point — just starts the server`
      },
      {
        type: 'h2',
        text: '2. The Controller-Service Pattern'
      },
      {
        type: 'p',
        text: "Controllers handle HTTP concerns only: parsing the request, calling the service, sending the response. Services handle business logic. This separation means your business logic is testable without spinning up an HTTP server, and reusable across REST endpoints, cron jobs, and Socket.io handlers."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// controllers/userController.js — thin, only HTTP concerns
import { asyncHandler } from '../middleware/asyncHandler.js';
import * as userService from '../services/userService.js';

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const user = await userService.registerUser({ name, email, password });
  res.status(201).json({ success: true, data: user });
});

// services/userService.js — all the actual logic
import User from '../models/User.js';
import { hashPassword } from '../utils/auth.js';
import { sendWelcomeEmail } from './emailService.js';

export async function registerUser({ name, email, password }) {
  const existing = await User.findOne({ email });
  if (existing) throw Object.assign(new Error('Email already in use'), { statusCode: 409 });

  const hashed = await hashPassword(password);
  const user = await User.create({ name, email, password: hashed });
  await sendWelcomeEmail(user);

  return { id: user._id, name: user.name, email: user.email };
}`
      },
      {
        type: 'h2',
        text: '3. Centralized Error Handling'
      },
      {
        type: 'p',
        text: "Without centralized error handling, every controller has its own try/catch with its own error response format. Centralize it once and never think about it again. The `asyncHandler` wrapper is the key — it catches any thrown error and forwards it to the error middleware automatically."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// middleware/errorHandler.js
export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  // Mongoose duplicate key error
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'A record with that value already exists.',
    });
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: messages.join(', ') });
  }

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

// middleware/asyncHandler.js
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);`
      },
      {
        type: 'h2',
        text: '4. Environment Validation on Startup'
      },
      {
        type: 'p',
        text: "One of the most painful bugs in production: the app starts, serves traffic, then crashes two hours later because a missing env variable only matters at runtime. Validate all required environment variables at startup and crash immediately if any are missing. This turns a silent runtime error into a loud deployment error."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// config/env.js — validate on import, before anything else
const required = ['MONGO_URI', 'JWT_SECRET', 'JWT_REFRESH_SECRET', 'CLIENT_URL'];

required.forEach((key) => {
  if (!process.env[key]) {
    console.error(\`Missing required env variable: \${key}\`);
    process.exit(1); // crash loudly — better than failing silently later
  }
});

export const config = {
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
  clientUrl: process.env.CLIENT_URL,
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
};`
      },
      {
        type: 'h2',
        text: '5. MongoDB Schema Design Principles'
      },
      {
        type: 'p',
        text: "The golden rule: structure your data the way your application reads it, not the way it logically relates. Embed when data is read together and small. Reference when data is large, updated independently, or shared across entities. For a social network: embed the post author's name and avatar (denormalized) but reference the author _id. Yes, this means updating two places if the user changes their name — but your feed query goes from three joins to zero."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// models/Post.js
// Embed author snapshot — fast reads, no join needed
const postSchema = new Schema({
  content: { type: String, required: true },
  author: {
    _id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: String,     // denormalized — fast feed queries
    avatar: String,   // denormalized — same reason
  },
  likes: [{ type: Schema.Types.ObjectId, ref: 'User' }], // reference for large lists
  createdAt: { type: Date, default: Date.now },
});

// Index fields you filter or sort on
postSchema.index({ 'author._id': 1, createdAt: -1 });`
      },
      {
        type: 'h2',
        text: '6. Rate Limiting — Non-Negotiable for Production'
      },
      {
        type: 'p',
        text: "Without rate limiting, your API is one script away from being taken down or abused. Add `express-rate-limit` before you deploy anything publicly. Apply a general limit to all routes, and a stricter limit to auth endpoints specifically — brute-forcing login is the first thing attackers try."
      },
      {
        type: 'code',
        lang: 'js',
        text: `import rateLimit from 'express-rate-limit';

// General API limit
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { success: false, message: 'Too many requests, slow down.' },
});

// Stricter limit for auth routes
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10, // only 10 login attempts per 15 min
  message: { success: false, message: 'Too many login attempts.' },
});

// app.js
app.use('/api', apiLimiter);
app.use('/api/auth', authLimiter); // more restrictive, applied on top`
      },
    ]
  },
  {
    slug: 'nextjs-performance-optimization',
    title: 'Next.js Performance: Achieving 95+ Lighthouse Scores',
    description: 'Practical techniques for optimizing Next.js applications — image optimization, font loading, bundle splitting, and measuring what matters.',
    category: 'Performance',
    readTime: '11 min read',
    date: 'February 2026',
    dateISO: '2026-02-01',
    featured: false,
    content: [
      {
        type: 'intro',
        text: "A 100ms delay in page load reduces conversions by 7%. This guide covers the specific Next.js optimizations that moved my portfolio Lighthouse score from 72 to 97 — with the exact changes, in the order that had the most impact."
      },
      {
        type: 'h2',
        text: '1. Images: The Biggest Single Win'
      },
      {
        type: 'p',
        text: "Unoptimized images are almost always the #1 reason for low Lighthouse scores. Replace every `<img>` tag with `next/image`. It automatically converts to WebP, generates responsive srcsets, adds lazy loading, and prevents CLS by reserving the exact space needed. For above-the-fold images (hero, header), add `priority` to preload them — this is the single biggest LCP improvement you can make."
      },
      {
        type: 'code',
        lang: 'js',
        text: `import Image from 'next/image';

// Hero image — above the fold, so use priority
<Image
  src="/hero.png"
  alt="Hero banner"
  width={1200}
  height={630}
  priority              // tells Next.js to preload this — improves LCP
  placeholder="blur"    // shows blurred version while loading — prevents CLS
  blurDataURL="data:image/png;base64,..." // tiny base64 preview
/>

// Profile photo — below fold, lazy load is fine
<Image
  src="/avatar.jpg"
  alt="Sahil Chaurasiya"
  width={80}
  height={80}
  className="rounded-full"
  // no priority — lazy loaded by default
/>`
      },
      {
        type: 'h2',
        text: '2. Fonts Without Layout Shift'
      },
      {
        type: 'p',
        text: "Google Fonts loaded via a `<link>` tag in your HTML cause two problems: a render-blocking network request and a layout shift when the custom font swaps in. `next/font` solves both. It downloads fonts at build time, self-hosts them, and injects the CSS inline. Zero external network request, zero layout shift."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// app/layout.js
import { Syne, Space_Mono } from 'next/font/google';

const syne = Syne({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  preload: true,
});

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={\`\${syne.variable} \${spaceMono.variable}\`}>
      <body>{children}</body>
    </html>
  );
}`
      },
      {
        type: 'h2',
        text: '3. Dynamic Imports for Heavy Components'
      },
      {
        type: 'p',
        text: "Three.js scenes, chart libraries, and rich text editors can add hundreds of kilobytes to your initial JavaScript bundle. If they're not visible on first load, they don't belong in the initial bundle. Use `dynamic()` with `ssr: false` for client-only heavy components. The `loading` prop shows a skeleton while the component is fetched."
      },
      {
        type: 'code',
        lang: 'js',
        text: `import dynamic from 'next/dynamic';

// This chunk is only downloaded when this component is rendered
const HeavyChart = dynamic(() => import('./components/HeavyChart'), {
  ssr: false,        // client-only — avoids server rendering issues
  loading: () => (
    <div className="h-64 w-full animate-pulse bg-white/5 rounded-lg" />
  ),
});

// AnimatedBackground with Three.js — only load on client
const ThreeScene = dynamic(() => import('./components/ThreeScene'), {
  ssr: false,
  loading: () => null,
});`
      },
      {
        type: 'h2',
        text: '4. Analyzing Your Bundle — Find What\'s Slow'
      },
      {
        type: 'p',
        text: "You can't optimize what you can't measure. Install `@next/bundle-analyzer` to visualize exactly what's in your JavaScript bundle. Run it once — you'll almost certainly find a library you imported for one feature that accounts for 30% of your bundle size."
      },
      {
        type: 'code',
        lang: 'bash',
        text: `npm install @next/bundle-analyzer

# next.config.mjs
import withBundleAnalyzer from '@next/bundle-analyzer';
const analyze = withBundleAnalyzer({ enabled: process.env.ANALYZE === 'true' });
export default analyze({ /* your next config */ });

# Run the analyzer
ANALYZE=true npm run build
# Opens a treemap in your browser showing every module and its size`
      },
      {
        type: 'h2',
        text: '5. Suspense Boundaries for Perceived Performance'
      },
      {
        type: 'p',
        text: "Even if your page can't load faster, it can feel faster. Wrap slow data-fetching components in `<Suspense>` with a skeleton fallback. The page shell renders instantly, and each section fills in progressively. Users see something immediately instead of staring at a blank screen — this alone dramatically improves perceived performance without changing a single network request."
      },
      {
        type: 'code',
        lang: 'js',
        text: `import { Suspense } from 'react';

export default function Dashboard() {
  return (
    <main>
      {/* Renders immediately — no data needed */}
      <DashboardHeader />

      {/* Shows skeleton while fetching — doesn't block header */}
      <Suspense fallback={<StatsSkeleton />}>
        <StatsPanel /> {/* async server component that fetches data */}
      </Suspense>

      <Suspense fallback={<FeedSkeleton />}>
        <ActivityFeed />
      </Suspense>
    </main>
  );
}`
      },
      {
        type: 'h2',
        text: '6. The Quick Wins Checklist'
      },
      {
        type: 'p',
        text: "Beyond the major items above, these smaller changes each move the needle: remove unused dependencies (run `npx depcheck`), add `rel=\"noopener noreferrer\"` to all external links, enable HTTP/2 on your host (Vercel does this automatically), compress your public folder images before uploading, and set proper cache headers on static assets. None of these alone is dramatic — but together they're often worth 5–10 more Lighthouse points."
      },
    ]
  },
  {
    slug: 'jwt-authentication-nodejs',
    title: 'JWT Authentication in Node.js: A Production Guide',
    description: 'Build a secure, production-ready JWT authentication system with refresh tokens, role-based access control, and proper security practices.',
    category: 'Backend',
    readTime: '13 min read',
    date: 'October 2025',
    dateISO: '2025-10-20',
    featured: false,
    content: [
      {
        type: 'intro',
        text: "JWTs are everywhere, but most implementations have security holes you could drive a truck through. This guide covers access tokens, refresh tokens, httpOnly cookies, and RBAC — the exact patterns I use in every production application I build."
      },
      {
        type: 'h2',
        text: '1. Access Token + Refresh Token Pattern'
      },
      {
        type: 'p',
        text: "Short-lived access tokens (15 minutes) paired with long-lived refresh tokens (7 days). The access token travels in memory on the client — never in localStorage, never in a cookie the client can read. The refresh token goes in an httpOnly cookie so JavaScript cannot touch it at all. This combination stops XSS attacks from stealing tokens while keeping the user logged in across sessions."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// utils/tokens.js
import jwt from 'jsonwebtoken';

export function generateAccessToken(userId, role) {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }  // short-lived
  );
}

export function generateRefreshToken(userId) {
  return jwt.sign(
    { userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );
}

// controllers/authController.js — login response
export const login = asyncHandler(async (req, res) => {
  const user = await authService.validateCredentials(req.body);

  const accessToken = generateAccessToken(user._id, user.role);
  const refreshToken = generateRefreshToken(user._id);

  // Refresh token in httpOnly cookie — JS cannot read this
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
  });

  // Access token in response body — client stores in memory
  res.json({ success: true, accessToken, user: { id: user._id, role: user.role } });
});`
      },
      {
        type: 'h2',
        text: '2. The Refresh Endpoint'
      },
      {
        type: 'p',
        text: "When the access token expires (every 15 minutes), the client silently calls `/auth/refresh`. The server reads the httpOnly cookie, validates the refresh token, and returns a new access token. The user never sees a logout. If the refresh token is also expired or invalid, return 401 and force a fresh login."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// controllers/authController.js
import jwt from 'jsonwebtoken';

export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) throw Object.assign(new Error('Not authenticated'), { statusCode: 401 });

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  } catch {
    throw Object.assign(new Error('Session expired, please log in again'), { statusCode: 401 });
  }

  const user = await User.findById(payload.userId).select('role');
  if (!user) throw Object.assign(new Error('User not found'), { statusCode: 401 });

  const newAccessToken = generateAccessToken(user._id, user.role);
  res.json({ success: true, accessToken: newAccessToken });
});`
      },
      {
        type: 'h2',
        text: '3. Protecting Routes with Middleware'
      },
      {
        type: 'p',
        text: "Auth middleware reads the `Authorization: Bearer <token>` header, verifies it, and attaches the decoded user to `req.user`. Every protected route just uses this middleware — no duplicated token logic anywhere."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// middleware/auth.js
import jwt from 'jsonwebtoken';

export const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    throw Object.assign(new Error('Not authorized'), { statusCode: 401 });
  }

  const token = authHeader.split(' ')[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw Object.assign(new Error('Token invalid or expired'), { statusCode: 401 });
  }

  next();
});

// Role-based access control
export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    throw Object.assign(
      new Error(\`Role '\${req.user.role}' is not allowed here\`),
      { statusCode: 403 }
    );
  }
  next();
};

// routes/adminRoutes.js
router.get('/users', protect, authorize('admin'), getAllUsers);
router.delete('/users/:id', protect, authorize('admin'), deleteUser);`
      },
      {
        type: 'h2',
        text: '4. Token Rotation — Detecting Stolen Refresh Tokens'
      },
      {
        type: 'p',
        text: "Basic refresh tokens have one weakness: if someone steals the refresh token cookie, they can generate access tokens forever. Token rotation solves this: every time a refresh token is used, replace it with a new one and invalidate the old one. If an old (already-used) refresh token is ever presented, it means someone is replaying a stolen token — immediately invalidate all sessions for that user."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// Store the current valid refresh token hash in the DB
// models/User.js
refreshTokenHash: { type: String, default: null }

// On refresh — rotate the token
import crypto from 'crypto';

export const refresh = asyncHandler(async (req, res) => {
  const incoming = req.cookies.refreshToken;
  const incomingHash = crypto.createHash('sha256').update(incoming).digest('hex');

  const user = await User.findOne({ refreshTokenHash: incomingHash });

  if (!user) {
    // Hash not found — could be a replay attack, nuke all sessions
    // (In a real app you'd also clear all refresh tokens for this user)
    throw Object.assign(new Error('Invalid session'), { statusCode: 401 });
  }

  // Issue new tokens and update the stored hash
  const newRefreshToken = generateRefreshToken(user._id);
  const newHash = crypto.createHash('sha256').update(newRefreshToken).digest('hex');
  await User.findByIdAndUpdate(user._id, { refreshTokenHash: newHash });

  res.cookie('refreshToken', newRefreshToken, { httpOnly: true, secure: true, sameSite: 'strict' });
  res.json({ accessToken: generateAccessToken(user._id, user.role) });
});`
      },
      {
        type: 'h2',
        text: '5. Common Security Mistakes to Avoid'
      },
      {
        type: 'p',
        text: "Never store JWTs in localStorage — XSS can steal them trivially. Never use the same secret for access and refresh tokens — if one leaks, both are compromised. Always validate the token algorithm in your verify call (`algorithms: ['HS256']`) to prevent the \"alg: none\" attack where an attacker strips the signature. And always set an expiry — a JWT without `exp` is valid forever."
      },
    ]
  },
  {
    slug: 'mongodb-schema-design',
    title: 'MongoDB Schema Design: Embed vs Reference',
    description: 'When to embed documents and when to use references in MongoDB. Real examples from production applications.',
    category: 'Database',
    readTime: '10 min read',
    date: 'October 2025',
    dateISO: '2025-10-05',
    featured: false,
    content: [
      {
        type: 'intro',
        text: "The most common MongoDB mistake: applying relational database thinking to a document database. MongoDB is not MySQL with flexible columns — it's a fundamentally different model that rewards you when you embrace it. Here's the mental model that makes schema decisions obvious."
      },
      {
        type: 'h2',
        text: 'The One Rule That Covers 80% of Cases'
      },
      {
        type: 'p',
        text: "If you always access B when you access A, embed B in A. If you sometimes access B independently of A, reference it. A blog post always shows its author's name — embed the name (not the full author document). A user has written many posts — reference from posts to user. The key insight is to model for your most frequent read patterns, not for abstract correctness."
      },
      {
        type: 'h2',
        text: 'Embedding: When and How'
      },
      {
        type: 'code',
        lang: 'js',
        text: `// Good embed — address is always shown with the user, never accessed alone
const userSchema = new Schema({
  name: String,
  email: String,
  address: {          // embedded subdocument
    street: String,
    city: String,
    state: String,
    pincode: String,
  },
});

// Good embed — comments are small, always shown with the post
const postSchema = new Schema({
  title: String,
  content: String,
  // Embed comments IF they're bounded in number and always shown together
  // Warning: MongoDB documents cap at 16MB — don't embed unbounded arrays
  tags: [String],    // small array of primitives — always embed
});`
      },
      {
        type: 'h2',
        text: 'Referencing: When and How'
      },
      {
        type: 'p',
        text: "Use references when the related data is large, frequently updated independently, shared across multiple documents, or unbounded in count. A user's posts list is unbounded — don't embed it in the user document. An order references a product — you don't want to duplicate the full product details in every order, and if the product price changes, you'd have to update thousands of orders."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// Reference pattern — order references product by ID
const orderSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      product: { type: Schema.Types.ObjectId, ref: 'Product' },
      // Snapshot price at time of order — intentionally denormalized
      // so order history stays accurate even if product price changes
      priceAtPurchase: Number,
      quantity: Number,
    },
  ],
  total: Number,
  createdAt: { type: Date, default: Date.now },
});

// Populate references when querying
const order = await Order.findById(id)
  .populate('user', 'name email')
  .populate('items.product', 'name images');`
      },
      {
        type: 'h2',
        text: 'The Hybrid Pattern: Denormalize Strategically'
      },
      {
        type: 'p',
        text: "The most powerful pattern is neither pure embedding nor pure referencing — it's strategic denormalization. Store the reference ID for correctness, but also copy the fields you need for display. This gives you fast reads without joins, while keeping data integrity for operations that need it."
      },
      {
        type: 'code',
        lang: 'js',
        text: `// Hybrid — store reference + snapshot of display fields
const postSchema = new Schema({
  content: String,
  author: {
    _id: { type: Schema.Types.ObjectId, ref: 'User' }, // reference
    name: String,    // denormalized snapshot — fast feed queries
    avatar: String,  // denormalized snapshot — no extra lookup needed
  },
  likeCount: { type: Number, default: 0 }, // cached count — avoid $count aggregation
  likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
});

// When user updates their name, update the snapshot too:
await Post.updateMany({ 'author._id': userId }, { 'author.name': newName });`
      },
      {
        type: 'h2',
        text: 'Indexing: The Other Half of Schema Design'
      },
      {
        type: 'p',
        text: "A perfect schema with no indexes will still be slow. Add indexes on every field you filter, sort, or use in a query condition. Compound indexes follow the ESR rule: Equality fields first, Sort fields second, Range fields last. Without the right index, a query scans every document in the collection — fine at 1,000 documents, catastrophic at 1,000,000."
      },
      {
        type: 'code',
        lang: 'js',
        text: `const postSchema = new Schema({ ... });

// Single field — for filtering by author
postSchema.index({ 'author._id': 1 });

// Compound — for "get all posts by author, sorted by date" query
// Follows ESR: author (equality) + createdAt (sort)
postSchema.index({ 'author._id': 1, createdAt: -1 });

// Text index — for search functionality
postSchema.index({ title: 'text', content: 'text' });

// Unique index — prevent duplicate emails at DB level
userSchema.index({ email: 1 }, { unique: true });

// TTL index — auto-delete documents after a time (great for sessions, OTPs)
otpSchema.index({ createdAt: 1 }, { expireAfterSeconds: 600 }); // 10 min`
      },
      {
        type: 'h2',
        text: 'Gotcha: The 16MB Document Limit'
      },
      {
        type: 'p',
        text: "MongoDB documents have a hard 16MB size limit. This catches people who embed unbounded arrays — imagine embedding all comments on a viral post that receives 50,000 replies. Always ask: could this array grow without bound? If yes, it must be a separate collection with a reference. The safe rule: arrays of primitives (tags, small IDs) are fine to embed. Arrays of objects that grow with user activity belong in their own collection."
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