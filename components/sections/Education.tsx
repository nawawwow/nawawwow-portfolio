'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from '@/components/ui/Icon';
import { educations } from '@/data/education';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';
import { formatDate } from '@/lib/utils';

export function Education() {
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="container">
        <SectionHeading
          icon={<GraduationCap className="h-4 w-4" />}
          title={t('education.title')}
          subtitle={t('education.subtitle')}
        />

        <div className="space-y-6">
          {educations.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px 0px' }}
              transition={{
                delay: shouldReduceMotion ? 0 : idx * 0.1,
                duration: shouldReduceMotion ? 0 : 0.4,
              }}
              className="workspace-card workspace-card-hover group p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                {/* Icon */}
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-google-border bg-google-blue-bg text-google-blue shadow-google-sm dark:bg-accent">
                  <GraduationCap className="h-6 w-6" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold">{getText(edu.degree, locale)}</h3>
                      <p className="mt-0.5 text-sm font-semibold text-google-blue">
                        {getText(edu.school, locale)}
                      </p>
                    </div>
                    {edu.honors && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-google-yellow-bg px-2.5 py-0.5 text-xs font-bold text-google-yellow dark:bg-google-yellow/15">
                        <Award className="h-3 w-3" />
                        {edu.honors}
                      </span>
                    )}
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-google-blue" />
                      {formatDate(edu.startDate, locale)} — {formatDate(edu.endDate, locale)}
                    </span>
                    <span className="text-border">•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-google-blue" />
                      {edu.location}
                    </span>
                    {edu.gpa && (
                      <>
                        <span className="text-border">•</span>
                        <span className="font-medium text-foreground">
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
                    <div className="mt-3">
                      <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {t('education.activities')}
                      </h4>
                      <ul className="ml-4 list-disc space-y-0.5 text-sm text-muted-foreground">
                        {edu.activities.map((act, i) => (
                          <li key={i}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
