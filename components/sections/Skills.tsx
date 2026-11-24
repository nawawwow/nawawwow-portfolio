'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Cloud, Code2, Desktop, Server, Terminal } from '@/components/ui/Icon';
import { curatedStackGroups } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';

const groupIcons = {
  frontend: Code2,
  backend: Server,
  'desktop-native': Desktop,
  'cloud-workflow': Cloud,
};

export function Skills() {
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="workspace-section-alt py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          icon={<Terminal className="h-4 w-4" />}
          eyebrow={t('skills.eyebrow')}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        {curatedStackGroups.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {curatedStackGroups.map((group, idx) => {
              const Icon = groupIcons[group.id as keyof typeof groupIcons] ?? Code2;

              return (
                <motion.div
                  key={group.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px 0px' }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.35,
                    delay: shouldReduceMotion ? 0 : idx * 0.06,
                  }}
                  className="workspace-card workspace-card-hover p-6"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 dark:bg-accent dark:text-brand-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {getText(group.title, locale)}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {getText(group.subtitle, locale)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-accent dark:hover:text-brand-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="workspace-card p-8 text-center text-sm text-muted-foreground">
            {t('skills.subtitle')}
          </div>
        )}
      </div>
    </section>
  );
}
