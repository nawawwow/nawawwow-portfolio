import { Projects } from '@/components/sections/Projects';
import { getServerLocale } from '@/lib/server-locale';
import { translate } from '@/lib/i18n';
import { getAvailableProjectImages } from '@/lib/project-assets';

export async function generateMetadata() {
  const locale = await getServerLocale();
  return {
    title: translate('projects.allTitle', locale),
    description: translate('projects.subtitle', locale),
  };
}

export default function ProjectsPage() {
  const availableImages = getAvailableProjectImages();

  return (
    <div className="pt-20">
      <Projects availableImages={availableImages} />
    </div>
  );
}
