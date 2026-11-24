'use client';

import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Clock, Desktop, Layers, Rocket, Server } from '@/components/ui/Icon';
import { engagementSteps, services, type ServiceId } from '@/data/services';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';

const serviceIcons = {
  rocket: Rocket,
  desktop: Desktop,
  server: Server,
};

export function Services() {
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const router = useRouter();

  const handleDiscussScope = (serviceId: ServiceId) => {
    window.dispatchEvent(new CustomEvent<ServiceId>('select-service', { detail: serviceId }));
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    } else {
      router.push('/#contact');
    }
  };

  return (
    <section id="services" className="workspace-section-alt py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          icon={<Layers className="h-4 w-4" />}
          eyebrow={t('services.eyebrow')}
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />

        {/* 3 Productized Engineering Packages */}
        {services.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = serviceIcons[service.icon];
              const deliverables = getText(service.deliverables, locale);

              return (
                <motion.article
                  key={service.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px 0px' }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.35,
                    delay: shouldReduceMotion ? 0 : idx * 0.07,
                  }}
                  className="workspace-card workspace-card-hover flex flex-col p-6 sm:p-7"
                >
                  {/* Top icon + duration */}
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 dark:bg-accent dark:text-brand-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-mono text-xs font-medium text-muted-foreground">
                      <Clock className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                      {getText(service.duration, locale)}
                    </span>
                  </div>

                  {/* Audience & Title */}
                  <p className="text-xs font-medium text-brand-700 dark:text-brand-300">
                    {getText(service.audience, locale)}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-foreground">
                    {getText(service.title, locale)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {getText(service.summary, locale)}
                  </p>

                  {/* Pricing Policy Pill */}
                  <div className="mt-4 rounded-xl border border-brand-200/80 bg-brand-50/70 px-3.5 py-2 text-xs font-medium text-brand-800 dark:border-brand-400/20 dark:bg-accent/60 dark:text-brand-300">
                    {getText(service.pricingNote, locale)}
                  </div>

                  {/* Deliverables */}
                  <div className="mt-5 flex-1">
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {t('services.deliverables')}
                    </p>
                    <ul className="space-y-2 text-sm text-foreground/90">
                      {deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-300" />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/80 pt-4">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-800 dark:bg-accent dark:text-brand-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Scope Discussion CTA */}
                  <Button
                    type="button"
                    variant={idx === 0 ? 'primary' : 'tonal'}
                    size="md"
                    onClick={() => handleDiscussScope(service.id)}
                    className="mt-6 w-full justify-between focus-visible:ring-2 active:scale-[0.98] disabled:opacity-50"
                  >
                    <span>{t('services.discussScope')}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="workspace-card p-8 text-center text-sm text-muted-foreground">
            {t('services.subtitle')}
          </div>
        )}

        {/* 4-Step Collaboration Process */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px 0px' }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
          className="workspace-card mt-10 p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
                {t('services.processTitle')}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{t('services.processSubtitle')}</p>
            </div>
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((step) => (
              <li
                key={step.number}
                className="flex flex-col rounded-xl border border-border/80 bg-background/70 p-4 dark:bg-card/60"
              >
                <span className="inline-flex w-fit items-center rounded-full bg-brand-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-brand-800 dark:bg-accent dark:text-brand-300">
                  {step.number}
                </span>
                <h4 className="mt-3 font-display text-base font-semibold text-foreground">
                  {getText(step.title, locale)}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {getText(step.description, locale)}
                </p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
