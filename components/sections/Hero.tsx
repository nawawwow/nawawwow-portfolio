'use client';

import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  Award,
  Briefcase,
  Cloud,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from '@/components/ui/Icon';
import { personal } from '@/data/personal';
import { LinkButton } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';
import { SafeImage } from '@/components/ui/SafeImage';

export function Hero() {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const roles = getText(personal.roles, locale);

  const currentRole = roles[roleIndex % roles.length] ?? roles[0] ?? '';

  useEffect(() => {
    if (shouldReduceMotion) return undefined;

    const typeSpeed = isDeleting ? 50 : 100;
    const delay = !isDeleting && charIndex === currentRole.length ? 2000 : typeSpeed;

    const timeout = window.setTimeout(() => {
      if (!isDeleting && charIndex < currentRole.length) {
        setText(currentRole.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setText(currentRole.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [charIndex, currentRole, isDeleting, roles.length, shouldReduceMotion]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-background pt-20"
    >
      {/* Dashboard-inspired background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-google-blue/10 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-google-green/10 blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: Text content */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7 }}
            className="text-center lg:text-left"
          >
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: shouldReduceMotion ? 0 : 0.2,
                duration: shouldReduceMotion ? 0 : 0.2,
              }}
              className="workspace-chip mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span
                  className={cn(
                    'absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75',
                    !shouldReduceMotion && 'animate-ping'
                  )}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              {t('hero.available')}
            </motion.div>

            {/* Greeting */}
            <p className="mb-2 text-base font-medium text-muted-foreground sm:text-lg">
              {t('hero.greeting')}{' '}
              <span className="font-semibold text-foreground">{personal.name}</span> 👋
            </p>

            {/* Name heading with gradient */}
            <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {personal.name}
            </h1>

            {/* Typing animation */}
            <div className="mb-6 flex h-12 items-center justify-center gap-2 text-xl font-semibold sm:text-2xl lg:justify-start">
              <Sparkles className="h-5 w-5 text-google-blue" />
              <span className="text-foreground">
                {shouldReduceMotion ? currentRole : text}
                <span
                  className={cn(
                    'ml-0.5 inline-block h-6 w-0.5 translate-y-0.5 bg-google-blue',
                    !shouldReduceMotion && (isDeleting ? 'animate-blink' : 'animate-pulse')
                  )}
                />
              </span>
            </div>

            {/* Bio */}
            <p className="mx-auto mb-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base lg:mx-0">
              {getText(personal.shortBio, locale)}
            </p>

            {/* Location */}
            <div className="mb-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground lg:justify-start">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-google-blue" />
                <span>{getText(personal.location, locale)}</span>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="mb-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <LinkButton href="#projects" variant="gradient" size="lg">
                {t('hero.viewProjects')}
                <ArrowDown className="h-4 w-4" />
              </LinkButton>
              <LinkButton
                href="https://nawawwow.my.id/curriculum-vitae.html"
                external
                variant="outline"
                size="lg"
              >
                <Download className="h-4 w-4" />
                {t('hero.downloadCV')}
              </LinkButton>
            </div>

            {/* Social links */}
            <div className="flex items-center justify-center gap-2 lg:justify-start">
              <span className="text-xs text-muted-foreground">{t('hero.findMeOn')}</span>
              <div className="flex items-center gap-1">
                {[
                  { href: personal.social.github, icon: Github, label: 'GitHub' },
                  { href: personal.social.linkedin, icon: Linkedin, label: 'LinkedIn' },
                  { href: personal.social.email, icon: Mail, label: 'Email' },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="rounded-md p-2 text-muted-foreground transition-all hover:bg-accent hover:text-foreground"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Profile command center */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
              delay: shouldReduceMotion ? 0 : 0.2,
            }}
            className="relative mx-auto flex items-center justify-center"
          >
            <div className="workspace-card workspace-card-hover w-full max-w-md p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {t('hero.profileConsole')}
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-foreground">
                    {t('hero.engineerSnapshot')}
                  </h2>
                </div>
                <span className="rounded-full bg-google-green-bg px-3 py-1 text-xs font-bold text-google-green dark:bg-google-green/15">
                  {t('hero.active')}
                </span>
              </div>

              <div className="overflow-hidden rounded-2xl border border-google-border bg-card p-2 shadow-google-sm">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-google-blue-bg">
                  <SafeImage
                    src="/profile.jpg"
                    alt={personal.name}
                    fill
                    sizes="(max-width: 640px) 80vw, 384px"
                    className="object-cover"
                    fallback={
                      <div className="flex h-full w-full items-center justify-center bg-google-blue-bg text-6xl font-bold text-google-blue">
                        {personal.initials}
                      </div>
                    }
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  {
                    icon: Briefcase,
                    label: t('hero.simulatorRAndD'),
                    value: 'X-Plane 12',
                    color: 'text-google-blue',
                    bg: 'bg-google-blue-bg',
                  },
                  {
                    icon: Cloud,
                    label: t('hero.cloud'),
                    value: 'GCP',
                    color: 'text-google-green',
                    bg: 'bg-google-green-bg',
                  },
                  {
                    icon: Code2,
                    label: t('hero.frontend'),
                    value: 'React',
                    color: 'text-google-yellow',
                    bg: 'bg-google-yellow-bg',
                  },
                  {
                    icon: Award,
                    label: t('hero.graduate'),
                    value: 'Distinction',
                    color: 'text-google-red',
                    bg: 'bg-google-red-bg',
                  },
                ].map(({ icon: Icon, label, value, color, bg }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-google-border bg-card p-3 shadow-google-sm"
                  >
                    <div
                      className={`mb-2 flex h-8 w-8 items-center justify-center rounded-lg ${bg} ${color} dark:bg-accent`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="text-sm font-bold">{value}</div>
                    <div className="text-xs text-muted-foreground">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: shouldReduceMotion ? 0 : 1.5,
            duration: shouldReduceMotion ? 0 : undefined,
          }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
            transition={{
              duration: shouldReduceMotion ? 0 : 2,
              repeat: shouldReduceMotion ? 0 : Infinity,
            }}
            className="flex flex-col items-center gap-1 text-xs text-muted-foreground"
          >
            <span>{t('hero.scrollDown')}</span>
            <ArrowDown className="h-4 w-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
