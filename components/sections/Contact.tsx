'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, Mail, Phone, MapPin, CheckCircle } from '@/components/ui/Icon';
import { personal } from '@/data/personal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';
import { buildMailtoUrl, contactSchema, type ContactMessage } from '@/lib/contact';

export function Contact({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const [status, setStatus] = useState<'idle' | 'opened'>('idle');
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactMessage>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactMessage) => {
    setStatus('opened');
    reset();
    window.open(buildMailtoUrl(personal.social.email, data), '_self');
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container">
        <SectionHeading
          icon={<Mail className="h-4 w-4" />}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
          level={headingLevel}
        />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left: Contact info */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
            className="space-y-6"
          >
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t('contact.intro')}
            </p>

            <div className="space-y-4">
              <a
                href={personal.social.email}
                className="workspace-card workspace-card-hover group flex items-center gap-4 p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-google-blue-bg text-google-blue transition-colors dark:bg-accent">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t('contact.info.email')}
                  </p>
                  <p className="font-medium">{personal.email}</p>
                </div>
              </a>

              <a
                href={`tel:${personal.phone.replace(/\s/g, '')}`}
                className="workspace-card workspace-card-hover group flex items-center gap-4 p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-google-green-bg text-google-green transition-colors dark:bg-accent">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t('contact.info.phone')}
                  </p>
                  <p className="font-medium">{personal.phone}</p>
                </div>
              </a>

              <div className="workspace-card flex items-center gap-4 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-google-yellow-bg text-google-yellow dark:bg-accent">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t('contact.info.location')}
                  </p>
                  <p className="font-medium">{getText(personal.location, locale)}</p>
                </div>
              </div>
            </div>

            <div className="workspace-card p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t('contact.info.social')}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  { href: personal.social.github, label: 'GitHub' },
                  { href: personal.social.linkedin, label: 'LinkedIn' },
                  { href: personal.social.twitter, label: 'Twitter' },
                  { href: personal.social.instagram, label: 'Instagram' },
                ].map(({ href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-google-border bg-card px-3 py-1.5 text-xs font-semibold transition-colors hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
            className="workspace-card workspace-card-hover p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                  {t('contact.yourName')}
                </label>
                <input
                  {...register('name')}
                  type="text"
                  id="name"
                  className="w-full rounded-xl border border-input bg-card px-3 py-2 text-sm transition-colors focus:border-google-blue focus:outline-none focus:ring-2 focus:ring-google-blue/20"
                  placeholder={t('contact.namePlaceholder')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-xs text-red-500">
                    {t('contact.validation.name')}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                  {t('contact.yourEmail')}
                </label>
                <input
                  {...register('email')}
                  type="email"
                  id="email"
                  className="w-full rounded-xl border border-input bg-card px-3 py-2 text-sm transition-colors focus:border-google-blue focus:outline-none focus:ring-2 focus:ring-google-blue/20"
                  placeholder={t('contact.emailPlaceholder')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-xs text-red-500">
                    {t('contact.validation.email')}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">
                  {t('contact.subject')}
                </label>
                <input
                  {...register('subject')}
                  type="text"
                  id="subject"
                  className="w-full rounded-xl border border-input bg-card px-3 py-2 text-sm transition-colors focus:border-google-blue focus:outline-none focus:ring-2 focus:ring-google-blue/20"
                  placeholder={t('contact.subjectPlaceholder')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1 text-xs text-red-500">
                    {t('contact.validation.subject')}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  {t('contact.yourMessage')}
                </label>
                <textarea
                  {...register('message')}
                  id="message"
                  rows={5}
                  className="w-full resize-none rounded-xl border border-input bg-card px-3 py-2 text-sm transition-colors focus:border-google-blue focus:outline-none focus:ring-2 focus:ring-google-blue/20"
                  placeholder={t('contact.messagePlaceholder')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-xs text-red-500">
                    {t('contact.validation.message')}
                  </p>
                )}
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                <Send className="h-4 w-4" />
                {t('contact.emailMe')}
              </Button>

              {status === 'opened' && (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  aria-live="polite"
                  className="flex items-center gap-2 rounded-md bg-green-500/10 p-3 text-sm text-green-600 dark:text-green-400"
                >
                  <CheckCircle className="h-4 w-4" />
                  {t('contact.emailOpened')}
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
