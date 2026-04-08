import ProjectsClient from './ProjectsClient';

export const metadata = {
  title: 'Projects – Full-Stack Web Development Portfolio',
  description: 'Explore projects by Sahil Chaurasiya: alumni platforms, business websites, personal dashboards, and more. Built with Next.js, MERN stack, and modern web technologies.',
  alternates: { canonical: 'https://sahilchaurasiya.dev/project' },
  openGraph: {
    title: 'Projects | Sahil Chaurasiya',
    description: 'Full-stack projects built with Next.js, MERN, React, and more.',
    url: 'https://sahilchaurasiya.dev/project',
  },
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
