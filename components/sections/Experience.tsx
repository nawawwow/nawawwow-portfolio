'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Users, Calendar, MapPin, Code } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { calculateDuration, formatDate } from '@/lib/utils';
import { sortedExperiences } from '@/lib/content';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';

const typeIcons = {
  work: Briefcase,
  organization: Users,
  bootcamp: Code,
};

const typeColors = {
  work: 'bg-google-blue-bg text-google-blue dark:bg-google-blue/15',
  organization: 'bg-google-green-bg text-google-green dark:bg-google-green/15',
  bootcamp: 'bg-google-yellow-bg text-google-yellow dark:bg-google-yellow/15',
};

export function Experience() {
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="container">
        <SectionHeading
          icon={<Briefcase className="h-4 w-4" />}
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 h-full w-px bg-google-border sm:left-1/2 sm:-translate-x-px" />

          <div className="space-y-12">
            {sortedExperiences.map((exp, idx) => {
              const Icon = typeIcons[exp.type];
              const isEven = idx % 2 === 0;
              const duration = calculateDuration(exp.startDate, exp.endDate, locale);

              return (
                <motion.div
                  key={exp.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px 0px' }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
                  className={`relative flex flex-col gap-6 sm:flex-row sm:items-start ${
                    isEven ? '' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 top-6 z-10 -translate-x-1/2 sm:left-1/2">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-4 border-background shadow-google-sm ${typeColors[exp.type]}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-12 w-full sm:ml-0 sm:w-1/2 ${isEven ? 'sm:pr-12' : 'sm:pl-12'}`}
                  >
                    <div className="workspace-card workspace-card-hover group p-6">
                      {/* Header */}
                      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-bold">{getText(exp.position, locale)}</h3>
                          <p className="mt-0.5 text-sm font-semibold text-google-blue">
                            {getText(exp.company, locale)}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${typeColors[exp.type]}`}
                        >
                          {t(`experience.types.${exp.type}`)}
                        </span>
                      </div>

                      {/* Meta */}
                      <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-google-blue" />
                          {formatDate(exp.startDate, locale)} —{' '}
                          {exp.endDate === 'present'
                            ? t('experience.present')
                            : formatDate(exp.endDate, locale)}
                        </span>
                        <span className="text-border">•</span>
                        <span>{duration}</span>
                        <span className="text-border">•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-google-blue" />
                          {exp.location}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
                        {getText(exp.description, locale)}
                      </p>

                      {/* Achievements */}
                      <details className="group/details">
                        <summary className="mb-2 flex cursor-pointer list-none items-center gap-1 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-google-blue">
                          <span>{t('experience.achievements')}</span>
                          <span className="transition-transform group-open/details:rotate-90">
                            ›
                          </span>
                        </summary>
                        <ul className="ml-4 list-disc space-y-1 text-sm text-muted-foreground">
                          {getText(exp.achievements, locale).map((ach, i) => (
                            <li key={i}>{ach}</li>
                          ))}
                        </ul>
                      </details>

                      {/* Technologies */}
                      {exp.technologies && exp.technologies.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-google-blue-bg px-2.5 py-0.5 text-xs font-semibold text-google-blue dark:bg-accent"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Spacer for the other side */}
                  <div className="hidden sm:block sm:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
