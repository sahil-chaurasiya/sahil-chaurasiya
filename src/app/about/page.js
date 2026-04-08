import AboutClient from './AboutClient';

export const metadata = {
  title: 'About – Sahil Chaurasiya | Full-Stack Developer',
  description: 'Learn about Sahil Chaurasiya — Software Developer at Tofly Media, Bhopal, India. Previously at Shroti Telecom. MERN stack & Next.js expert, open to freelance.',
  alternates: { canonical: 'https://sahilchaurasiya.dev/about' },
  openGraph: {
    title: 'About Sahil Chaurasiya',
    description: 'Full-Stack Developer at Tofly Media, Bhopal, India. Next.js, MERN, React.',
    url: 'https://sahilchaurasiya.dev/about',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
