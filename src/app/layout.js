import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/footer'
import { Plus_Jakarta_Sans } from 'next/font/google'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const SITE_URL = 'https://sahilchaurasiya.dev'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Sahil Chaurasiya | Freelance Full-Stack Developer – Next.js, MERN, React',
    template: '%s | Sahil Chaurasiya',
  },
  description:
    'Hire Sahil Chaurasiya – a freelance Full-Stack Developer from Bhopal, India specializing in Next.js, React, Node.js, MongoDB, and custom web applications. Available for freelance projects.',
  keywords: [
    'Sahil Chaurasiya',
    'freelance web developer India',
    'full stack developer for hire',
    'Next.js developer',
    'MERN stack developer',
    'React developer India',
    'Node.js developer',
    'freelance developer Bhopal',
    'hire full stack developer',
    'custom web development',
    'Next.js developer portfolio',
  ],
  authors: [{ name: 'Sahil Chaurasiya', url: SITE_URL }],
  creator: 'Sahil Chaurasiya',
  publisher: 'Sahil Chaurasiya',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    title: 'Sahil Chaurasiya | Freelance Full-Stack Developer',
    description: 'Freelance Full-Stack Developer from Bhopal, India. Next.js, MERN, React. Available for hire.',
    url: SITE_URL,
    siteName: 'Sahil Chaurasiya',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Sahil Chaurasiya – Freelance Full-Stack Developer' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sahil Chaurasiya | Freelance Full-Stack Developer',
    description: 'Freelance Full-Stack Developer – Next.js, MERN, React. Available for hire.',
    images: ['/og-image.png'],
  },
  alternates: { canonical: SITE_URL },
}

export default function RootLayout({ children }) {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        "name": "Sahil Chaurasiya",
        "url": SITE_URL,
        "jobTitle": "Freelance Full-Stack Developer",
        "description": "Freelance Full-Stack Web Developer from Bhopal, India specializing in Next.js, React, Node.js, and MongoDB.",
        "email": "chaurasiyasahil18@gmail.com",
        "telephone": "+91-8176078586",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Bhopal",
          "addressRegion": "Madhya Pradesh",
          "addressCountry": "IN"
        },
        "knowsAbout": ["JavaScript", "React.js", "Next.js", "Node.js", "MongoDB", "Express.js", "Tailwind CSS", "REST APIs", "Full-Stack Development"],
        "sameAs": [
          "https://www.linkedin.com/in/sahil-chaurasiya-4a2505248/",
          "https://github.com/sahil-chaurasiya"
        ],
        "worksFor": { "@type": "Organization", "name": "Freelance" }
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": "Sahil Chaurasiya – Freelance Full-Stack Developer",
        "inLanguage": "en-US",
        "publisher": { "@id": `${SITE_URL}/#person` }
      }
    ]
  }

  const safeSchema = JSON.stringify(schemaData).replace(/</g, '\\u003c')

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <meta name="theme-color" content="#080808" />
        <meta name="color-scheme" content="dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      </head>
      <body className="bg-[#080808] text-[#f0f0f0] min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeSchema }}
        />
      </body>
    </html>
  )
}
