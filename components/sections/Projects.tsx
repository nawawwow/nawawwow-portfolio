'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Cloud,
  Code,
  ExternalLink,
  FolderGit2,
  Gamepad2,
  Github,
  Globe,
  Wrench,
} from '@/components/ui/Icon';
import { featuredProjects, projects, type Project } from '@/data/projects';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LinkButton } from '@/components/ui/Button';
import { ProjectPreviewVisual } from '@/components/ui/ProjectPreviewVisual';
import { cn } from '@/lib/utils';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';

const categoryIcons = {
  web: Globe,
  cloud: Cloud,
  sim: Code,
  game: Gamepad2,
  tool: Wrench,
};

type ProjectsProps = {
  featuredOnly?: boolean;
  availableImages?: Record<string, string>;
};

export function Projects({ featuredOnly = false, availableImages = {} }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const visibleProjects = featuredOnly ? featuredProjects : projects;
  const filteredProjects =
    featuredOnly || activeCategory === 'all'
      ? visibleProjects
      : visibleProjects.filter((p) => p.category === activeCategory);

  const categories = ['all', ...Array.from(new Set(projects.map((p) => p.category)))];

  const leadProject: Project | undefined = featuredOnly ? visibleProjects[0] : undefined;
  const secondaryFeatured = featuredOnly ? visibleProjects.slice(1, 3) : [];

  return (
    <section id={featuredOnly ? 'work' : 'projects'} className="bg-background py-16 sm:py-24">
      {featuredOnly && <div id="projects" aria-hidden="true" className="scroll-mt-24" />}
      <div className="container">
        <SectionHeading
          icon={<FolderGit2 className="h-4 w-4" />}
          eyebrow={t('projects.eyebrow')}
          title={featuredOnly ? t('projects.title') : t('projects.allTitle')}
          subtitle={t('projects.subtitle')}
          level={featuredOnly ? 'h2' : 'h1'}
        />

        {featuredOnly ? (
          /* Homepage Asymmetric Case-Study Showcase */
          <div className="space-y-6">
            {leadProject ? (
              <motion.article
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px 0px' }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
                className="workspace-card workspace-card-hover grid grid-cols-1 overflow-hidden lg:grid-cols-12"
              >
                <div className="min-h-[260px] border-b border-border sm:min-h-[320px] lg:col-span-7 lg:min-h-[360px] lg:border-b-0 lg:border-r">
                  <ProjectPreviewVisual
                    visualType={leadProject.visualType}
                    title={leadProject.title}
                    imageSrc={availableImages[leadProject.slug]}
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-brand-100 px-2.5 py-0.5 font-medium text-brand-800 dark:bg-accent dark:text-brand-300">
                        {t(`projects.categories.${leadProject.category}`)}
                      </span>
                      <span className="font-mono text-muted-foreground">
                        {getText(leadProject.context, locale)}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">
                      <Link
                        href={`/projects/${leadProject.slug}`}
                        className="rounded-sm transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:text-brand-300"
                      >
                        {leadProject.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {getText(leadProject.shortDescription, locale)}
                    </p>

                    {/* Outcome Metrics */}
                    <div className="mt-5 grid grid-cols-3 gap-2">
                      {leadProject.metrics.slice(0, 3).map((metric) => (
                        <div
                          key={metric.value}
                          className="rounded-xl border border-border/70 bg-brand-50/70 px-2.5 py-2 dark:bg-accent/50"
                        >
                          <div className="font-mono text-xs font-semibold text-brand-800 dark:text-brand-300 sm:text-sm">
                            {metric.value}
                          </div>
                          <div className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                            {getText(metric.label, locale)}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Stack */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {leadProject.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-foreground/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/80 pt-5">
                    <LinkButton href={`/projects/${leadProject.slug}`} variant="primary" size="md">
                      <span>{t('projects.viewDetails')}</span>
                      <ArrowRight className="h-4 w-4" />
                    </LinkButton>
                    {leadProject.liveUrl && (
                      <LinkButton href={leadProject.liveUrl} external variant="outline" size="md">
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{t('projects.viewLive')}</span>
                      </LinkButton>
                    )}
                    {leadProject.githubUrl && (
                      <LinkButton href={leadProject.githubUrl} external variant="outline" size="md">
                        <Github className="h-3.5 w-3.5" />
                        <span>{t('projects.viewCode')}</span>
                      </LinkButton>
                    )}
                  </div>
                </div>
              </motion.article>
            ) : (
              <div className="workspace-card p-8 text-center text-sm text-muted-foreground">
                {t('projects.subtitle')}
              </div>
            )}

            {/* 2-Column Supporting Flagship Case Studies */}
            {secondaryFeatured.length > 0 && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {secondaryFeatured.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px 0px' }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.35,
                      delay: shouldReduceMotion ? 0 : idx * 0.08,
                    }}
                    className="workspace-card workspace-card-hover flex flex-col overflow-hidden"
                  >
                    <div className="h-[240px] border-b border-border sm:h-[260px]">
                      <ProjectPreviewVisual
                        visualType={project.visualType}
                        title={project.title}
                        imageSrc={availableImages[project.slug]}
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-brand-100 px-2.5 py-0.5 font-medium text-brand-800 dark:bg-accent dark:text-brand-300">
                          {t(`projects.categories.${project.category}`)}
                        </span>
                        {project.status === 'wip' && (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono font-semibold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                            {t('projects.wipBadge')}
                          </span>
                        )}
                        <span className="font-mono text-muted-foreground">
                          {getText(project.context, locale)}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-foreground">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="rounded-sm transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:text-brand-300"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {getText(project.shortDescription, locale)}
                      </p>

                      {/* Metrics */}
                      <div className="mt-4 grid grid-cols-3 gap-2">
                        {project.metrics.slice(0, 3).map((metric) => (
                          <div
                            key={metric.value}
                            className="rounded-xl border border-border/70 bg-brand-50/70 px-2.5 py-2 dark:bg-accent/50"
                          >
                            <div className="font-mono text-xs font-semibold text-brand-800 dark:text-brand-300">
                              {metric.value}
                            </div>
                            <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
                              {getText(metric.label, locale)}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Stack */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-foreground/85"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 5 && (
                          <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                            +{project.technologies.length - 5}
                          </span>
                        )}
                      </div>

                      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                        <LinkButton href={`/projects/${project.slug}`} variant="tonal" size="md">
                          <span>{t('projects.viewDetails')}</span>
                          <ArrowRight className="h-4 w-4" />
                        </LinkButton>
                        {project.liveUrl && (
                          <LinkButton href={project.liveUrl} external variant="outline" size="md">
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{t('projects.viewLive')}</span>
                          </LinkButton>
                        )}
                        {project.githubUrl && (
                          <LinkButton href={project.githubUrl} external variant="outline" size="md">
                            <Github className="h-3.5 w-3.5" />
                            <span>{t('projects.viewCode')}</span>
                          </LinkButton>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

            <div className="flex justify-center pt-4">
              <LinkButton href="/projects" variant="outline" size="lg">
                <span>{t('projects.viewAll')}</span>
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
            </div>
          </div>
        ) : (
          /* Full Archive View (/projects) with Category Filter */
          <div>
            <div
              role="tablist"
              aria-label={t('projects.allTitle')}
              className="mb-8 flex flex-wrap items-center gap-2"
            >
              {categories.map((cat) => {
                const Icon =
                  cat === 'all' ? FolderGit2 : categoryIcons[cat as keyof typeof categoryIcons];
                const count =
                  cat === 'all'
                    ? projects.length
                    : projects.filter((p) => p.category === cat).length;
                const isSelected = activeCategory === cat;

                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      'inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] disabled:opacity-50',
                      isSelected
                        ? 'border-brand-600 bg-brand-600 text-white shadow-google-sm dark:border-brand-500 dark:bg-brand-500'
                        : 'border-border bg-card text-muted-foreground hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-accent dark:hover:text-brand-300'
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{t(`projects.categories.${cat}`)}</span>
                    <span className="text-xs opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>

            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredProjects.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : idx * 0.04,
                      duration: shouldReduceMotion ? 0 : 0.28,
                    }}
                    className="workspace-card workspace-card-hover flex flex-col overflow-hidden"
                  >
                    <div className="h-[220px] border-b border-border sm:h-[240px]">
                      <ProjectPreviewVisual
                        visualType={project.visualType}
                        title={project.title}
                        imageSrc={availableImages[project.slug]}
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-brand-100 px-2.5 py-0.5 font-medium text-brand-800 dark:bg-accent dark:text-brand-300">
                          {t(`projects.categories.${project.category}`)}
                        </span>
                        {project.status === 'wip' && (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono font-semibold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                            {t('projects.wipBadge')}
                          </span>
                        )}
                        <span className="font-mono text-muted-foreground">
                          {getText(project.context, locale)}
                        </span>
                      </div>

                      <h2 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-foreground">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="rounded-sm transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:text-brand-300"
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {getText(project.shortDescription, locale)}
                      </p>

                      {project.metrics.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.metrics.slice(0, 3).map((metric) => (
                            <span
                              key={metric.value}
                              className="rounded-lg bg-brand-50 px-2.5 py-1 text-xs dark:bg-accent/60"
                            >
                              <strong className="font-mono text-brand-800 dark:text-brand-300">
                                {metric.value}
                              </strong>{' '}
                              <span className="text-muted-foreground">
                                {getText(metric.label, locale)}
                              </span>
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-foreground/85"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 5 && (
                          <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                            +{project.technologies.length - 5}
                          </span>
                        )}
                      </div>

                      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                        <LinkButton href={`/projects/${project.slug}`} variant="tonal" size="md">
                          <span>{t('projects.viewDetails')}</span>
                          <ArrowRight className="h-4 w-4" />
                        </LinkButton>
                        {project.githubUrl && (
                          <LinkButton href={project.githubUrl} external variant="outline" size="md">
                            <Github className="h-3.5 w-3.5" />
                            <span>{t('projects.viewCode')}</span>
                          </LinkButton>
                        )}
                        {project.liveUrl && (
                          <LinkButton href={project.liveUrl} external variant="outline" size="md">
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{t('projects.viewLive')}</span>
                          </LinkButton>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <div className="workspace-card flex flex-col items-center justify-center p-10 text-center">
                <p className="text-sm text-muted-foreground">{t('projects.subtitle')}</p>
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-brand-600 px-5 text-sm font-medium text-white focus-visible:ring-2 active:scale-[0.98] disabled:opacity-50"
                >
                  {t('projects.categories.all')}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
