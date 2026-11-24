import { Hero } from '@/components/sections/Hero';
import { CredibilityStrip } from '@/components/sections/CredibilityStrip';
import { Projects } from '@/components/sections/Projects';
import { Services } from '@/components/sections/Services';
import { Experience } from '@/components/sections/Experience';
import { Skills } from '@/components/sections/Skills';
import { Contact } from '@/components/sections/Contact';
import { getAvailableProjectImages } from '@/lib/project-assets';

export default function HomePage() {
  const availableImages = getAvailableProjectImages();

  return (
    <>
      <Hero availableImages={availableImages} />
      <CredibilityStrip />
      <Projects featuredOnly availableImages={availableImages} />
      <Services />
      <Experience compact />
      <Skills />
      <Contact />
    </>
  );
}
