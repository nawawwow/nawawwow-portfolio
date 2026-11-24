'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Calendar,
  Check,
  Code,
  Download,
  MapPin,
  Users,
} from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LinkButton } from '@/components/ui/Button';
import { calculateDuration, formatDate } from '@/lib/utils';
import { sortedExperiences } from '@/lib/content';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';
import { personal } from '@/data/personal';

const typeIcons = {
  work: Briefcase,
  organization: Users,
  bootcamp: Code,
};

const CORE_EXPERIENCE_IDS = new Set([
  'falah-inovasi-teknologi',
  'bangkit-academy',
  'dicoding-kampus-merdeka',
]);

export function Experience({ compact = false }: { compact?: boolean }) {
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const items = compact
    ? sortedExperiences.filter((exp) => CORE_EXPERIENCE_IDS.has(exp.id))
    : sortedExperiences;

  return (
    <section id="experience" className="bg-background py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          icon={<Briefcase className="h-4 w-4" />}
          eyebrow={t('experience.eyebrow')}
          title={compact ? t('experience.title') : t('experience.fullTitle')}
          subtitle={t('experience.subtitle')}
        />

        {compact ? (
          /* Homepage Compact Engineering Track Record (3 Core Roles) */
          <div className="space-y-4">
            {items.length > 0 ? (
              items.map((exp, idx) => {
                const duration = calculateDuration(exp.startDate, exp.endDate, locale);
                const bullets = getText(exp.achievements, locale).slice(
                  0,
                  exp.id === 'falah-inovasi-teknologi' ? 3 : 2
                );

                return (
                  <motion.article
                    key={exp.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px 0px' }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.35,
                      delay: shouldReduceMotion ? 0 : idx * 0.06,
                    }}
                    className="workspace-card workspace-card-hover p-6"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                            {getText(exp.position, locale)}
                          </h3>
                          <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-medium text-brand-800 dark:bg-accent dark:text-brand-300">
                            {t(`experience.types.${exp.type}`)}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-brand-700 dark:text-brand-300">
                          {getText(exp.company, locale)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:flex-col sm:items-end sm:gap-1">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                          {formatDate(exp.startDate, locale)} —{' '}
                          {exp.endDate === 'present'
                            ? t('experience.present')
                            : formatDate(exp.endDate, locale)}
                          <span className="text-border">·</span>
                          {duration}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {bullets.map((ach) => (
                        <li key={ach} className="flex items-start gap-2.5">
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-300" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.technologies && exp.technologies.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/80 pt-4">
                        {exp.technologies.slice(0, 7).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-foreground/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.article>
                );
              })
            ) : (
              <div className="workspace-card p-8 text-center text-sm text-muted-foreground">
                {t('experience.subtitle')}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
              <LinkButton
                href="/about"
                variant="tonal"
                size="md"
                className="hover:border-brand-500/60 focus-visible:ring-2 active:scale-[0.98] disabled:opacity-50"
              >
                <span>{t('experience.viewFullBackground')}</span>
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton
                href={personal.resumeUrl}
                external
                variant="outline"
                size="md"
                className="hover:border-brand-500/60 focus-visible:ring-2 active:scale-[0.98] disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                <span>{t('hero.downloadCV')} (PDF)</span>
              </LinkButton>
            </div>
          </div>
        ) : (
          /* Full Timeline (/about) */
          <div className="relative">
            <div
              className="absolute left-4 top-0 h-full w-px bg-border sm:left-6"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {items.map((exp, idx) => {
                const Icon = typeIcons[exp.type];
                const duration = calculateDuration(exp.startDate, exp.endDate, locale);

                return (
                  <motion.article
                    key={exp.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px 0px' }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.35,
                      delay: shouldReduceMotion ? 0 : idx * 0.04,
                    }}
                    className="relative pl-12 sm:pl-16"
                  >
                    <div
                      className="absolute left-4 top-6 z-10 -translate-x-1/2 sm:left-6"
                      aria-hidden="true"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border-4 border-background bg-brand-100 text-brand-700 shadow-google-sm dark:bg-accent dark:text-brand-300">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                    </div>

                    <div className="workspace-card workspace-card-hover p-6">
                      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-semibold text-foreground">
                            {getText(exp.position, locale)}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-brand-700 dark:text-brand-300">
                            {getText(exp.company, locale)}
                          </p>
                        </div>
                        <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-medium text-brand-800 dark:bg-accent dark:text-brand-300">
                          {t(`experience.types.${exp.type}`)}
                        </span>
                      </div>

                      <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1 font-mono">
                          <Calendar className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                          {formatDate(exp.startDate, locale)} —{' '}
                          {exp.endDate === 'present'
                            ? t('experience.present')
                            : formatDate(exp.endDate, locale)}
                        </span>
                        <span className="text-border">·</span>
                        <span>{duration}</span>
                        <span className="text-border">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                          {exp.location}
                        </span>
                      </div>

                      <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
                        {getText(exp.description, locale)}
                      </p>

                      <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                        {getText(exp.achievements, locale).map((ach) => (
                          <li key={ach} className="flex items-start gap-2.5">
                            <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-300" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>

                      {exp.technologies && exp.technologies.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/80 pt-3.5">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-800 dark:bg-accent dark:text-brand-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
