import { Projects } from '@/components/sections/Projects';
import { getServerLocale } from '@/lib/server-locale';
import { translate } from '@/lib/i18n';

export async function generateMetadata() {
  const locale = await getServerLocale();
  return {
    title: translate('projects.allTitle', locale),
    description: translate('projects.subtitle', locale),
  };
}

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      <Projects />
    </div>
  );
}
