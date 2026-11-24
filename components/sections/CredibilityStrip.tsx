'use client';

import { credibilityMetrics } from '@/data/services';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';

export function CredibilityStrip() {
  const { locale, t } = useLocale();

  return (
    <section
      aria-label={t('credibility.ariaLabel')}
      className="border-y border-border/80 bg-card/80 py-8"
    >
      <div className="container">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {credibilityMetrics.map((metric) => (
            <div
              key={metric.id}
              className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3.5 transition-colors hover:border-brand-400/60"
            >
              <div className="font-display text-xl font-semibold tracking-tight text-brand-700 dark:text-brand-300 sm:text-2xl">
                {metric.value}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-foreground sm:text-sm">
                {getText(metric.label, locale)}
              </div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                {getText(metric.detail, locale)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
