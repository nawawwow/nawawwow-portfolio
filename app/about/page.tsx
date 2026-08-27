import Link from 'next/link';
import { ArrowLeft, User } from '@/components/ui/Icon';
import { About } from '@/components/sections/About';
import { SectionHeading } from '@/components/ui/SectionHeading';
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
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-google-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground shadow-google-sm transition-colors hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('common.backHome')}
        </Link>
      </div>

      <About headingLevel="h1" />

      {/* Full bio */}
      <section className="container pb-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            icon={<User className="h-4 w-4" />}
            title={t('about.myStory')}
            subtitle={t('about.storySubtitle')}
          />
          <div className="workspace-card space-y-4 p-6 text-sm leading-relaxed text-muted-foreground sm:p-8 sm:text-base">
            {getText(personal.bio, locale)
              .split('\n\n')
              .map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
