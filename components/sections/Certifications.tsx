'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, Calendar, BadgeCheck, Filter } from '@/components/ui/Icon';
import { certifications } from '@/data/certifications';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn, formatDate } from '@/lib/utils';
import { useLocale } from '@/components/providers/LocaleProvider';

const issuers = ['all', ...Array.from(new Set(certifications.map((c) => c.issuerShort)))];

const issuerColors: Record<string, string> = {
  Dicoding: 'bg-google-blue-bg text-google-blue',
  Google: 'bg-google-green-bg text-google-green',
  Bangkit: 'bg-google-red-bg text-google-red',
  Codecademy: 'bg-google-blue-bg text-google-blue',
  Skilvul: 'bg-google-yellow-bg text-google-yellow',
};

export function Certifications() {
  const [activeIssuer, setActiveIssuer] = useState<string>('all');
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const filteredCerts =
    activeIssuer === 'all'
      ? certifications
      : certifications.filter((c) => c.issuerShort === activeIssuer);

  return (
    <section className="bg-google-workspace/70 py-20 dark:bg-background sm:py-28">
      <div className="container">
        <SectionHeading
          icon={<Award className="h-4 w-4" />}
          title={t('certifications.title')}
          subtitle={t('certifications.subtitle')}
        />

        {/* Issuer filter */}
        <div
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label={t('certifications.title')}
        >
          <Filter className="h-3.5 w-3.5 text-muted-foreground" />
          {issuers.map((issuer) => (
            <button
              key={issuer}
              type="button"
              onClick={() => setActiveIssuer(issuer)}
              aria-pressed={activeIssuer === issuer}
              className={cn(
                'rounded-full border px-3 py-1.5 text-xs font-semibold transition-all',
                activeIssuer === issuer
                  ? 'border-google-blue bg-google-blue text-white shadow-google-sm'
                  : 'border-google-border bg-card text-muted-foreground shadow-google-sm hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent'
              )}
            >
              {issuer === 'all'
                ? `${t('certifications.all')} (${certifications.length})`
                : `${issuer} (${certifications.filter((c) => c.issuerShort === issuer).length})`}
            </button>
          ))}
        </div>

        {/* Certifications grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCerts.map((cert, idx) => {
            const issuerTone = issuerColors[cert.issuerShort] || 'bg-muted text-muted-foreground';
            return (
              <motion.div
                key={cert.id}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{
                  delay: shouldReduceMotion ? 0 : idx * 0.02,
                  duration: shouldReduceMotion ? 0 : 0.3,
                }}
                className="workspace-card workspace-card-hover group relative overflow-hidden p-4"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-google-blue" />

                <div className="mb-2 flex items-start gap-3">
                  <div
                    className={cn(
                      'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl dark:bg-accent',
                      issuerTone
                    )}
                  >
                    <BadgeCheck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold leading-tight" title={cert.name}>
                      {cert.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{cert.issuer}</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-google-blue" />
                    {formatDate(cert.issueDate, locale)}
                  </span>
                  {cert.expiryDate && <span>→ {formatDate(cert.expiryDate, locale)}</span>}
                </div>

                {cert.credentialId && (
                  <p className="mt-1 font-mono text-xs text-muted-foreground/70">
                    ID: {cert.credentialId}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
