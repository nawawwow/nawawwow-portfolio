'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  Whatsapp,
} from '@/components/ui/Icon';
import { personal } from '@/data/personal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { useLocale } from '@/components/providers/LocaleProvider';
import {
  buildProjectMailtoUrl,
  buildQuickWhatsAppUrl,
  buildWhatsAppUrl,
  formatProjectBrief,
  projectBriefSchema,
  SERVICE_TYPE_VALUES,
  TIMELINE_VALUES,
  type ProjectBrief,
  type ProjectServiceType,
} from '@/lib/contact';
import { cn } from '@/lib/utils';

type SubmitFeedback = 'idle' | 'whatsapp' | 'email' | 'copied';

export function Contact({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const [feedback, setFeedback] = useState<SubmitFeedback>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const calUrl = process.env.NEXT_PUBLIC_CAL_URL;

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProjectBrief>({
    resolver: zodResolver(projectBriefSchema),
    defaultValues: {
      name: '',
      organization: '',
      contactInfo: '',
      serviceType: 'web-mvp',
      timeline: '1-3-months',
      message: '',
    },
  });

  const selectedService = useWatch({ control, name: 'serviceType' });
  const selectedTimeline = useWatch({ control, name: 'timeline' });

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const detail = (event as CustomEvent<ProjectServiceType>).detail;
      if (detail && SERVICE_TYPE_VALUES.includes(detail)) {
        setValue('serviceType', detail, { shouldValidate: true });
      }
    };

    window.addEventListener('select-service', onSelectService);
    return () => window.removeEventListener('select-service', onSelectService);
  }, [setValue]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = personal.social.email;
    }
  };

  const handleSendWhatsApp = (data: ProjectBrief) => {
    const url = buildWhatsAppUrl(personal.whatsappNumber, data, locale);
    window.open(url, '_blank', 'noopener,noreferrer');
    setFeedback('whatsapp');
  };

  const handleOpenEmailDraft = (data: ProjectBrief) => {
    const url = buildProjectMailtoUrl(personal.social.email, data, locale);
    window.open(url, '_self');
    setFeedback('email');
  };

  const handleCopyBrief = async (data: ProjectBrief) => {
    const text = formatProjectBrief(data, locale);
    try {
      await navigator.clipboard.writeText(text);
      setFeedback('copied');
    } catch {
      window.open(buildWhatsAppUrl(personal.whatsappNumber, data, locale), '_blank', 'noopener');
      setFeedback('whatsapp');
    }
  };

  const quickWhatsAppUrl = buildQuickWhatsAppUrl(personal.whatsappNumber, locale);

  return (
    <section id="contact" className="bg-background py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          icon={<Mail className="h-4 w-4" />}
          eyebrow={t('contact.eyebrow')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
          level={headingLevel}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Zero-Friction Direct Channels */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px 0px' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
            className="space-y-4 lg:col-span-5"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('contact.quickChannels')}
            </p>

            {/* Primary WhatsApp Direct Card */}
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="workspace-card workspace-card-hover group block border-brand-200 bg-brand-50/80 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] dark:border-brand-400/25 dark:bg-accent/60"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-google-sm dark:bg-brand-500">
                  <Whatsapp className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm transition-transform group-hover:translate-x-0.5 dark:bg-card dark:text-brand-300">
                  <span>{t('contact.whatsappAction')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                {t('contact.whatsappTitle')}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{t('contact.whatsappSubtitle')}</p>
              <p className="mt-2 font-mono text-xs font-medium text-brand-800 dark:text-brand-300">
                {personal.phone}
              </p>
            </a>

            {/* 1-Click Copy Email Card */}
            <div className="workspace-card workspace-card-hover p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 dark:bg-accent dark:text-brand-300">
                  <Mail className="h-5 w-5" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] disabled:opacity-50 dark:hover:bg-accent dark:hover:text-brand-300"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{t('contact.copiedAction')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                      <span>{t('contact.copyAction')}</span>
                    </>
                  )}
                </button>
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-foreground">
                {t('contact.copyEmailTitle')}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{t('contact.copyEmailSubtitle')}</p>
              <p className="mt-2 font-mono text-sm font-medium text-foreground">{personal.email}</p>
            </div>

            {/* Optional Cal.com / Discovery Call Slot */}
            {calUrl && (
              <a
                href={calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="workspace-card workspace-card-hover group flex items-center justify-between gap-4 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 dark:bg-accent dark:text-brand-300">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {t('contact.calTitle')}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {t('contact.calSubtitle')}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5 dark:text-brand-300" />
              </a>
            )}

            {/* SLA & Social */}
            <div className="workspace-card p-5">
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-300" />
                <span>{t('contact.slaBadge')}</span>
              </div>

              <div className="mt-4 border-t border-border/80 pt-4">
                <p className="text-xs font-medium text-muted-foreground">
                  {t('contact.info.social')}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <a
                    href={personal.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={personal.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Dennis-style Numbered 01-04 Scoping Brief */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px 0px' }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.4,
              delay: shouldReduceMotion ? 0 : 0.06,
            }}
            className="workspace-card p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-semibold text-foreground">
              {t('contact.formTitle')}
            </h3>

            <form onSubmit={handleSubmit(handleSendWhatsApp)} className="mt-6 space-y-5" noValidate>
              {/* 01 Name & Org */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    {t('contact.step1Name')}
                  </label>
                  <input
                    {...register('name')}
                    id="brief-name"
                    type="text"
                    autoComplete="name"
                    aria-label={t('contact.step1Name')}
                    placeholder={t('contact.namePlaceholder')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'brief-name-error' : undefined}
                    className="min-h-[44px] w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                  {errors.name && (
                    <p id="brief-name-error" className="mt-1 text-xs text-destructive">
                      {t('contact.validation.name')}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="brief-org"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    {t('contact.step1Org')}
                  </label>
                  <input
                    {...register('organization')}
                    id="brief-org"
                    type="text"
                    autoComplete="organization"
                    aria-label={t('contact.step1Org')}
                    placeholder={t('contact.orgPlaceholder')}
                    className="min-h-[44px] w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>
              </div>

              {/* 02 Contact Info */}
              <div>
                <label
                  htmlFor="brief-contact"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  {t('contact.step2Contact')}
                </label>
                <input
                  {...register('contactInfo')}
                  id="brief-contact"
                  type="text"
                  autoComplete="email"
                  aria-label={t('contact.step2Contact')}
                  placeholder={t('contact.contactPlaceholder')}
                  aria-invalid={Boolean(errors.contactInfo)}
                  aria-describedby={errors.contactInfo ? 'brief-contact-error' : undefined}
                  className="min-h-[44px] w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
                {errors.contactInfo && (
                  <p id="brief-contact-error" className="mt-1 text-xs text-destructive">
                    {t('contact.validation.contactInfo')}
                  </p>
                )}
              </div>

              {/* 03 Service Scope & Target Timeline */}
              <div className="space-y-4">
                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-foreground">
                    {t('contact.step3Service')}
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_TYPE_VALUES.map((serviceValue) => {
                      const active = selectedService === serviceValue;
                      return (
                        <button
                          key={serviceValue}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setValue('serviceType', serviceValue, { shouldValidate: true })
                          }
                          className={cn(
                            'min-h-[44px] rounded-full border px-4 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] disabled:opacity-50',
                            active
                              ? 'border-brand-600 bg-brand-600 text-white shadow-google-sm dark:border-brand-500 dark:bg-brand-500'
                              : 'border-border bg-background text-muted-foreground hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-accent dark:hover:text-brand-300'
                          )}
                        >
                          {t(`contact.services.${serviceValue}`)}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t('contact.step3Timeline')}
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {TIMELINE_VALUES.map((timelineValue) => {
                      const active = selectedTimeline === timelineValue;
                      return (
                        <button
                          key={timelineValue}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setValue('timeline', timelineValue, { shouldValidate: true })
                          }
                          className={cn(
                            'min-h-[44px] rounded-full border px-4 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] disabled:opacity-50',
                            active
                              ? 'border-brand-600 bg-brand-100 text-brand-800 dark:border-brand-400 dark:bg-accent dark:text-brand-300'
                              : 'border-border bg-background text-muted-foreground hover:border-brand-500/60 hover:text-foreground'
                          )}
                        >
                          {t(`contact.timelines.${timelineValue}`)}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              {/* 04 Project Brief */}
              <div>
                <label
                  htmlFor="brief-message"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  {t('contact.step4Message')}
                </label>
                <textarea
                  {...register('message')}
                  id="brief-message"
                  rows={4}
                  placeholder={t('contact.messagePlaceholder')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'brief-message-error' : undefined}
                  className="w-full resize-y rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
                {errors.message && (
                  <p id="brief-message-error" className="mt-1 text-xs text-destructive">
                    {t('contact.validation.message')}
                  </p>
                )}
              </div>

              {/* Zero-Friction Multi-Channel Submit Actions */}
              <div className="space-y-2.5 pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full focus-visible:ring-2 active:scale-[0.98] disabled:opacity-50"
                >
                  <Whatsapp className="h-4 w-4" />
                  <span>{t('contact.sendWhatsApp')}</span>
                </Button>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <Button
                    type="button"
                    variant="tonal"
                    size="md"
                    disabled={isSubmitting}
                    onClick={handleSubmit(handleOpenEmailDraft)}
                    className="w-full focus-visible:ring-2 active:scale-[0.98] disabled:opacity-50"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{t('contact.sendEmailDraft')}</span>
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    disabled={isSubmitting}
                    onClick={handleSubmit(handleCopyBrief)}
                    className="w-full focus-visible:ring-2 active:scale-[0.98] disabled:opacity-50"
                  >
                    <Copy className="h-4 w-4" />
                    <span>{t('contact.copyBrief')}</span>
                  </Button>
                </div>
              </div>

              {feedback !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2.5 rounded-xl border border-brand-200 bg-brand-50 p-3.5 text-sm text-brand-800 dark:border-brand-400/25 dark:bg-accent dark:text-brand-300"
                >
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    {feedback === 'whatsapp' && t('contact.briefSentWhatsApp')}
                    {feedback === 'email' && t('contact.briefOpenedEmail')}
                    {feedback === 'copied' && t('contact.briefCopied')}
                  </span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
