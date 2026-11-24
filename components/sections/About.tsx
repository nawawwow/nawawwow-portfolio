'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, Code2, Download, FileText, User, Users } from '@/components/ui/Icon';
import { personal } from '@/data/personal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LinkButton } from '@/components/ui/Button';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';
import { certificationCount } from '@/lib/content';
import { SafeImage } from '@/components/ui/SafeImage';

export function About({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const stats = [
    {
      icon: Code2,
      value: `${personal.stats.yearsExperience}+`,
      label: t('about.stats.years'),
    },
    {
      icon: Briefcase,
      value: `${personal.stats.projects}`,
      label: t('about.stats.projects'),
    },
    {
      icon: Award,
      value: `${certificationCount}`,
      label: t('about.stats.certifications'),
    },
    {
      icon: Users,
      value: `${personal.stats.communityMembers}`,
      label: t('about.stats.community'),
    },
  ];

  const paragraphs = getText(personal.bio, locale).split('\n\n');

  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="container">
        <SectionHeading
          icon={<User className="h-3.5 w-3.5" />}
          eyebrow={t('nav.about')}
          title={t('about.title')}
          subtitle={t('about.subtitle')}
          level={headingLevel}
        />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Profile, Quick Info & Dual CV Download */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
            className="space-y-5 lg:col-span-4"
          >
            <div className="workspace-card overflow-hidden p-2">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-brand-50 dark:bg-accent">
                <SafeImage
                  src="/profile.jpg"
                  alt={personal.name}
                  fill
                  sizes="(max-width: 1024px) 80vw, 360px"
                  className="object-cover"
                  fallback={
                    <div className="flex h-full w-full items-center justify-center bg-brand-50 font-display text-6xl font-semibold text-brand-700 dark:bg-accent dark:text-brand-300">
                      {personal.initials}
                    </div>
                  }
                />
              </div>
            </div>

            {/* Quick Profile Details */}
            <div className="workspace-card p-6">
              <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t('about.quickInfo')}
              </h2>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{t('about.name')}</dt>
                  <dd className="text-right font-medium text-foreground">{personal.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{t('about.role')}</dt>
                  <dd className="text-right font-medium text-foreground">
                    {getText(personal.role, locale)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{t('about.location')}</dt>
                  <dd className="text-right font-medium text-foreground">
                    {getText(personal.location, locale)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{t('about.languages')}</dt>
                  <dd className="text-right font-medium text-foreground">EN, ID</dd>
                </div>
              </dl>
            </div>

            {/* Dual CV PDF Download Card */}
            <div className="workspace-card border-brand-200 bg-brand-50/70 p-6 dark:border-brand-400/20 dark:bg-accent/50">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white dark:bg-brand-500">
                  <FileText className="h-4 w-4" />
                </div>
                <h2 className="font-display text-base font-semibold text-foreground">
                  {t('about.resumeTitle')}
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {t('about.resumeSubtitle')}
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <LinkButton href={personal.resumeUrl} external variant="primary" size="md">
                  <Download className="h-4 w-4" />
                  <span>{t('about.downloadModernCV')}</span>
                </LinkButton>
                <LinkButton href={personal.resumeHarvardUrl} external variant="outline" size="md">
                  <Download className="h-4 w-4" />
                  <span>{t('about.downloadHarvardCV')}</span>
                </LinkButton>
              </div>
            </div>
          </motion.div>

          {/* Right: Full Story & Verified Engineering Counters */}
          <div className="space-y-6 lg:col-span-8">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.4,
                delay: shouldReduceMotion ? 0 : 0.06,
              }}
              className="workspace-card p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl font-semibold text-foreground">
                {t('about.hello')} {personal.name}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{t('about.storySubtitle')}</p>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="workspace-card workspace-card-hover p-5 text-center"
                  >
                    <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700 dark:bg-accent dark:text-brand-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="font-mono text-2xl font-semibold tracking-tight text-foreground">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
