'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { User, Briefcase, Award, Users, Code2 } from '@/components/ui/Icon';
import { personal } from '@/data/personal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';
import { certificationCount } from '@/lib/content';
import { SafeImage } from '@/components/ui/SafeImage';

type Stat = {
  icon: typeof User;
  value: number;
  suffix?: string;
  label: string;
  color: string;
};

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || shouldReduceMotion) return;
    let start = 0;
    const duration = 1500;
    const increment = to / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= to) {
        setValue(to);
        clearInterval(timer);
      } else {
        setValue(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, shouldReduceMotion, to]);

  return (
    <span ref={ref}>
      {shouldReduceMotion ? to : value}
      {suffix}
    </span>
  );
}

export function About({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const stats: Stat[] = [
    {
      icon: Users,
      value: personal.stats.followers,
      label: t('about.stats.followers'),
      color: 'text-google-blue',
    },
    {
      icon: User,
      value: 500,
      suffix: '+',
      label: t('about.stats.connections'),
      color: 'text-google-green',
    },
    {
      icon: Award,
      value: certificationCount,
      label: t('about.stats.certifications'),
      color: 'text-google-yellow',
    },
    {
      icon: Code2,
      value: personal.stats.yearsExperience,
      suffix: '+',
      label: t('about.stats.years'),
      color: 'text-google-blue',
    },
    {
      icon: Briefcase,
      value: personal.stats.projects,
      label: t('about.stats.projects'),
      color: 'text-google-red',
    },
    {
      icon: Users,
      value: personal.stats.communityMembers,
      label: t('about.stats.community'),
      color: 'text-google-green',
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container">
        <SectionHeading
          icon={<User className="h-4 w-4" />}
          title={t('about.title')}
          subtitle={t('about.subtitle')}
          level={headingLevel}
        />

        <div className="grid items-start gap-10 lg:grid-cols-5">
          {/* Left: Image and quick info */}
          <AnimatedSection direction="left" className="lg:col-span-2">
            <div className="sticky top-24 space-y-6">
              <div className="workspace-card workspace-card-hover relative overflow-hidden p-2">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-google-blue-bg">
                  <SafeImage
                    src="/profile.jpg"
                    alt={personal.name}
                    fill
                    sizes="(max-width: 1024px) 80vw, 384px"
                    className="object-cover"
                    fallback={
                      <div className="flex h-full w-full items-center justify-center bg-google-blue-bg text-7xl font-bold text-google-blue">
                        {personal.initials}
                      </div>
                    }
                  />
                </div>
              </div>

              {/* Quick info card */}
              <div className="workspace-card workspace-card-hover p-6">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  {t('about.quickInfo')}
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">{t('about.name')}</dt>
                    <dd className="font-medium">{personal.name}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">{t('about.role')}</dt>
                    <dd className="font-medium">{getText(personal.role, locale)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">{t('about.location')}</dt>
                    <dd className="font-medium">{getText(personal.location, locale)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">{t('about.languages')}</dt>
                    <dd className="font-medium">ID, EN</dd>
                  </div>
                </dl>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Bio and stats */}
          <div className="space-y-8 lg:col-span-3">
            <AnimatedSection direction="right">
              <h3 className="mb-4 text-2xl font-bold">
                {t('about.hello')} {personal.name} 👋
              </h3>
              <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {getText(personal.bio, locale)
                  .split('\n\n')
                  .slice(0, 3)
                  .map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
              </div>
            </AnimatedSection>

            {/* Stats grid */}
            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                {stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: shouldReduceMotion ? 0 : idx * 0.05,
                        duration: shouldReduceMotion ? 0 : 0.4,
                      }}
                      className="workspace-card workspace-card-hover group p-4 text-center"
                    >
                      <Icon
                        className={`mx-auto mb-2 h-6 w-6 ${stat.color} transition-transform group-hover:scale-110`}
                      />
                      <div className="text-2xl font-extrabold tracking-tight text-foreground">
                        <Counter to={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
