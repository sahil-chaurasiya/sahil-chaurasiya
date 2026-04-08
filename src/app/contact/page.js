import ContactClient from './ContactClient';

export const metadata = {
  title: 'Contact – Hire Sahil Chaurasiya for Your Project',
  description: 'Get in touch with Sahil Chaurasiya for freelance web development, Next.js projects, MERN stack applications, or technical SEO work.',
  alternates: { canonical: 'https://sahilchaurasiya.dev/contact' },
  openGraph: {
    title: 'Contact Sahil Chaurasiya – Freelance Developer',
    url: 'https://sahilchaurasiya.dev/contact',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
