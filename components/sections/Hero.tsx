'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Copy, Github, Linkedin, Whatsapp } from '@/components/ui/Icon';
import { personal } from '@/data/personal';
import { featuredProjects } from '@/data/projects';
import { LinkButton } from '@/components/ui/Button';
import { ProjectPreviewVisual } from '@/components/ui/ProjectPreviewVisual';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';
import { buildQuickWhatsAppUrl } from '@/lib/contact';
import { cn } from '@/lib/utils';

type HeroProps = {
  availableImages?: Record<string, string>;
};

export function Hero({ availableImages = {} }: HeroProps) {
  const [activeSlug, setActiveSlug] = useState<string>(featuredProjects[0]?.slug ?? 'aksaracv');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const activeProject =
    featuredProjects.find((project) => project.slug === activeSlug) ?? featuredProjects[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = personal.social.email;
    }
  };

  const quickWhatsAppUrl = buildQuickWhatsAppUrl(personal.whatsappNumber, locale);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pt-36"
    >
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-60" />

      <div className="container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Value Proposition & Client CTA */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
            className="lg:col-span-6"
          >
            {/* Availability Pill */}
            <div className="workspace-chip mb-6">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{t('hero.availability')}</span>
            </div>

            {/* Calm Editorial Value-Prop H1 */}
            <h1 className="text-balance font-display text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
              {t('hero.headline')}
            </h1>

            {/* Credibility Anchor */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t('hero.subheadline')}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton href="/#contact" variant="primary" size="lg">
                <span>{t('hero.startProject')}</span>
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/#work" variant="outline" size="lg">
                <span>{t('hero.viewWork')}</span>
              </LinkButton>
            </div>

            {/* Compact Trust Links + 1-Click Copy Email + Quick WA */}
            <div className="mt-7 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
              >
                <Whatsapp className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] disabled:opacity-50 dark:hover:bg-accent dark:hover:text-brand-300"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{t('hero.copied')}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                    <span>{personal.email}</span>
                  </>
                )}
              </button>
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-700 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-700 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right: Option 2 — Interactive Project Showcase Switcher */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : 0.08,
            }}
            className="lg:col-span-6"
          >
            <div className="workspace-card overflow-hidden p-4 sm:p-5">
              {/* Switcher Header + Tabs */}
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {t('hero.showcaseLabel')}
                </p>
                <div
                  role="tablist"
                  aria-label={t('hero.showcaseLabel')}
                  className="flex flex-wrap gap-1.5"
                >
                  {featuredProjects.map((project) => {
                    const isSelected = project.slug === activeProject?.slug;
                    const shortLabel =
                      project.slug === 'aksaracv'
                        ? 'AksaraCV'
                        : project.slug === 'sar-mission-console'
                          ? 'SAR Console'
                          : 'FeedPicker';

                    return (
                      <button
                        key={project.slug}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveSlug(project.slug)}
                        className={cn(
                          'min-h-[36px] rounded-full px-3 text-xs font-medium transition-all active:scale-[0.98] disabled:opacity-50',
                          isSelected
                            ? 'bg-brand-600 text-white shadow-sm dark:bg-brand-500'
                            : 'border border-border bg-background text-muted-foreground hover:border-brand-400 hover:text-brand-700 dark:hover:text-brand-300'
                        )}
                      >
                        {shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Project Preview Frame */}
              {activeProject ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.slug}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
                  >
                    <div className="h-[260px] overflow-hidden rounded-xl border border-border sm:h-[290px]">
                      <ProjectPreviewVisual
                        visualType={activeProject.visualType}
                        title={activeProject.title}
                        imageSrc={availableImages[activeProject.slug]}
                      />
                    </div>

                    {/* Active Project Meta & Outcome Metrics */}
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div className="min-w-0">
                        <h2 className="font-display text-base font-semibold text-foreground sm:text-lg">
                          {activeProject.title}
                        </h2>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          {getText(activeProject.shortDescription, locale)}
                        </p>
                      </div>
                      <Link
                        href={`/projects/${activeProject.slug}`}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-brand-100 px-4 text-xs font-semibold text-brand-800 transition-colors hover:bg-brand-200/80 active:scale-[0.98] dark:bg-accent dark:text-brand-300 dark:hover:bg-brand-500/25"
                      >
                        <span>{t('hero.viewCaseStudy')}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    {/* Key Metrics Strip inside Switcher */}
                    <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-border/80 pt-3.5">
                      {activeProject.metrics.slice(0, 3).map((metric) => (
                        <div
                          key={metric.value}
                          className="rounded-xl bg-brand-50/70 px-2.5 py-2 dark:bg-accent/60"
                        >
                          <div className="font-mono text-xs font-semibold text-brand-800 dark:text-brand-300 sm:text-sm">
                            {metric.value}
                          </div>
                          <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
                            {getText(metric.label, locale)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="flex h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-border p-6 text-center">
                  <p className="text-sm text-muted-foreground">{t('projects.subtitle')}</p>
                  <LinkButton href="/projects" variant="outline" size="sm" className="mt-3">
                    {t('projects.viewAll')}
                  </LinkButton>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
