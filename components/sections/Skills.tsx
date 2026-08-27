'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Code2, Briefcase, Users, Sparkles, Layers } from '@/components/ui/Icon';
import { skillCategories } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { cn } from '@/lib/utils';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';
import { skillLevelPercentages } from '@/lib/content';

const categoryIcons = {
  'tools-technologies': Code2,
  'industry-knowledge': Briefcase,
  interpersonal: Users,
};

const levelColors = {
  expert: 'from-google-green to-google-green',
  advanced: 'from-google-blue to-google-blue',
  intermediate: 'from-google-yellow to-google-yellow',
  beginner: 'from-google-red to-google-red',
};

export function Skills() {
  const [activeTab, setActiveTab] = useState<string>('all');
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const filteredSkills =
    activeTab === 'all'
      ? skillCategories.flatMap((c) => c.skills)
      : skillCategories.find((c) => c.id === activeTab)?.skills || [];

  return (
    <section id="skills" className="bg-google-workspace/70 py-20 dark:bg-background sm:py-28">
      <div className="container">
        <SectionHeading
          icon={<Sparkles className="h-4 w-4" />}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        {/* Tabs */}
        <AnimatedSection delay={0.1}>
          <div
            className="mb-10 flex flex-wrap items-center justify-center gap-2"
            role="tablist"
            aria-label={t('skills.title')}
          >
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              role="tab"
              aria-selected={activeTab === 'all'}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all',
                activeTab === 'all'
                  ? 'border-google-blue bg-google-blue text-white shadow-google-sm'
                  : 'border-google-border bg-card text-muted-foreground shadow-google-sm hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent'
              )}
            >
              <Layers className="h-3.5 w-3.5" />
              {t('skills.all')}
              <span className="ml-1 text-xs opacity-70">
                ({skillCategories.reduce((acc, c) => acc + c.skills.length, 0)})
              </span>
            </button>
            {skillCategories.map((cat) => {
              const Icon = categoryIcons[cat.id as keyof typeof categoryIcons];
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  role="tab"
                  aria-selected={activeTab === cat.id}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all',
                    activeTab === cat.id
                      ? 'border-google-blue bg-google-blue text-white shadow-google-sm'
                      : 'border-google-border bg-card text-muted-foreground shadow-google-sm hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {getText(cat.name, locale)}
                  <span className="ml-1 text-xs opacity-70">({cat.skills.length})</span>
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -20 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={`${activeTab}-${skill.name}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: shouldReduceMotion ? 0 : idx * 0.03,
                  duration: shouldReduceMotion ? 0 : 0.3,
                }}
                className="workspace-card workspace-card-hover group p-4"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-medium">{skill.name}</span>
                  <span className="rounded-full bg-google-blue-bg px-2 py-0.5 text-xs font-semibold capitalize text-google-blue dark:bg-accent">
                    {t(`skills.levels.${skill.level}`)}
                  </span>
                </div>

                {/* Level bar */}
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={shouldReduceMotion ? false : { width: 0 }}
                    animate={{ width: `${skillLevelPercentages[skill.level]}%` }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : 0.1 + idx * 0.02,
                      duration: shouldReduceMotion ? 0 : 0.8,
                    }}
                    className={cn('h-full rounded-full bg-gradient-to-r', levelColors[skill.level])}
                    role="progressbar"
                    aria-label={`${skill.name} ${t(`skills.levels.${skill.level}`)}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={skillLevelPercentages[skill.level]}
                  />
                </div>

                {skill.yearsOfExperience && (
                  <div className="mt-2 text-xs text-muted-foreground">
                    {skill.yearsOfExperience}{' '}
                    {skill.yearsOfExperience > 1 ? t('skills.yearsExp') : t('skills.yearExp')}{' '}
                    {t('skills.experience')}
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
