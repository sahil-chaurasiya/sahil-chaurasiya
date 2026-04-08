import SkillsClient from './SkillsClient';

export const metadata = {
  title: 'Skills – Tech Stack & Expertise',
  description: 'Technical skills of Sahil Chaurasiya: Next.js, React, Node.js, MongoDB, Express.js, Python, Django, FastAPI, and more.',
  alternates: { canonical: 'https://sahilchaurasiya.dev/skills' },
};

export default function SkillsPage() {
  return <SkillsClient />;
}
