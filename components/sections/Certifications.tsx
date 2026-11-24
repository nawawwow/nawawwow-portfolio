'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, BadgeCheck, Calendar, Filter } from '@/components/ui/Icon';
import { certifications } from '@/data/certifications';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn, formatDate } from '@/lib/utils';
import { useLocale } from '@/components/providers/LocaleProvider';

const issuers = ['all', ...Array.from(new Set(certifications.map((c) => c.issuerShort)))];

export function Certifications() {
  const [activeIssuer, setActiveIssuer] = useState<string>('all');
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const filteredCerts =
    activeIssuer === 'all'
      ? certifications
      : certifications.filter((c) => c.issuerShort === activeIssuer);

  return (
    <section id="certifications" className="bg-background py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          icon={<Award className="h-3.5 w-3.5" />}
          eyebrow={t('certifications.eyebrow')}
          title={t('certifications.title')}
          subtitle={t('certifications.subtitle')}
        />

        {/* Unified Google Blue Issuer Filter */}
        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label={t('certifications.title')}
        >
          <span className="mr-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-700 dark:bg-accent dark:text-brand-300">
            <Filter className="h-3.5 w-3.5" />
          </span>
          {issuers.map((issuer) => {
            const active = activeIssuer === issuer;
            return (
              <button
                key={issuer}
                type="button"
                onClick={() => setActiveIssuer(issuer)}
                aria-pressed={active}
                className={cn(
                  'min-h-[44px] rounded-full border px-4 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] disabled:opacity-50',
                  active
                    ? 'border-brand-600 bg-brand-600 text-white shadow-google-sm dark:border-brand-500 dark:bg-brand-500'
                    : 'border-border bg-card text-muted-foreground hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-accent dark:hover:text-brand-300'
                )}
              >
                {issuer === 'all'
                  ? `${t('certifications.all')} (${certifications.length})`
                  : `${issuer} (${certifications.filter((c) => c.issuerShort === issuer).length})`}
              </button>
            );
          })}
        </div>

        {/* Certifications Grid */}
        {filteredCerts.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert, idx) => (
              <motion.article
                key={cert.id}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: shouldReduceMotion ? 0 : idx * 0.02,
                  duration: shouldReduceMotion ? 0 : 0.25,
                }}
                className="workspace-card workspace-card-hover relative overflow-hidden p-5"
              >
                <div className="mb-3 flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 dark:bg-accent dark:text-brand-300">
                    <BadgeCheck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3
                      className="font-display text-sm font-semibold leading-snug text-foreground"
                      title={cert.name}
                    >
                      {cert.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{cert.issuer}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                    {formatDate(cert.issueDate, locale)}
                  </span>
                  {cert.expiryDate && <span>→ {formatDate(cert.expiryDate, locale)}</span>}
                </div>

                {cert.credentialId && (
                  <p className="mt-1.5 font-mono text-[11px] text-muted-foreground/80">
                    ID: {cert.credentialId}
                  </p>
                )}
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="workspace-card p-8 text-center text-sm text-muted-foreground">
            {t('certifications.subtitle')}
          </div>
        )}
      </div>
    </section>
  );
}
