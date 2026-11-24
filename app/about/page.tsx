import Link from 'next/link';
import { ArrowLeft } from '@/components/ui/Icon';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Education } from '@/components/sections/Education';
import { Certifications } from '@/components/sections/Certifications';
import { personal } from '@/data/personal';
import { getServerLocale } from '@/lib/server-locale';
import { getText, translate } from '@/lib/i18n';

export async function generateMetadata() {
  const locale = await getServerLocale();
  return {
    title: translate('about.title', locale),
    description: getText(personal.shortBio, locale),
  };
}

export default async function AboutPage() {
  const locale = await getServerLocale();
  const t = (path: string) => translate(path, locale);

  return (
    <div className="pt-20">
      <div className="container pt-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-muted-foreground shadow-google-sm transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('common.backHome')}</span>
        </Link>
      </div>

      <About headingLevel="h1" />
      <Experience />
      <Education />
      <Certifications />
    </div>
  );
}
