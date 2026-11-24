'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from '@/components/ui/Icon';
import { educations } from '@/data/education';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';
import { formatDate } from '@/lib/utils';

export function Education() {
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="workspace-section-alt py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          icon={<GraduationCap className="h-3.5 w-3.5" />}
          eyebrow={t('education.eyebrow')}
          title={t('education.title')}
          subtitle={t('education.subtitle')}
        />

        <div className="space-y-5">
          {educations.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px 0px' }}
              transition={{
                delay: shouldReduceMotion ? 0 : idx * 0.06,
                duration: shouldReduceMotion ? 0 : 0.35,
              }}
              className="workspace-card workspace-card-hover p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 dark:bg-accent dark:text-brand-300">
                  <GraduationCap className="h-6 w-6" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {getText(edu.degree, locale)}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-brand-700 dark:text-brand-300">
                        {getText(edu.school, locale)}
                      </p>
                    </div>
                    {edu.honors && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800 dark:bg-accent dark:text-brand-300">
                        <Award className="h-3.5 w-3.5" />
                        <span>{edu.honors}</span>
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                      {formatDate(edu.startDate, locale)} — {formatDate(edu.endDate, locale)}
                    </span>
                    <span className="text-border">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                      {edu.location}
                    </span>
                    {edu.gpa && (
                      <>
                        <span className="text-border">·</span>
                        <span className="font-mono font-medium text-foreground">
                          {t('education.gpa')}: {edu.gpa}
                        </span>
                      </>
                    )}
                  </div>

                  {edu.description && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {getText(edu.description, locale)}
                    </p>
                  )}

                  {edu.activities && edu.activities.length > 0 && (
                    <div className="mt-3.5">
                      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {t('education.activities')}
                      </h4>
                      <ul className="ml-4 list-disc space-y-1 text-sm text-muted-foreground">
                        {edu.activities.map((act) => (
                          <li key={act}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
