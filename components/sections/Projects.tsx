'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  FolderGit2,
  ExternalLink,
  Github,
  Code,
  Cloud,
  Gamepad2,
  Wrench,
  Globe,
} from '@/components/ui/Icon';
import Link from 'next/link';
import { featuredProjects, projects } from '@/data/projects';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LinkButton } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getText } from '@/lib/i18n';
import { SafeImage } from '@/components/ui/SafeImage';

const categoryIcons = {
  web: Globe,
  cloud: Cloud,
  sim: Code,
  game: Gamepad2,
  tool: Wrench,
};

const categoryColors = {
  web: 'bg-google-blue-bg text-google-blue',
  cloud: 'bg-google-green-bg text-google-green',
  sim: 'bg-google-yellow-bg text-google-yellow',
  game: 'bg-google-green-bg text-google-green',
  tool: 'bg-google-red-bg text-google-red',
};

export function Projects({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const visibleProjects = featuredOnly ? featuredProjects : projects;

  const filteredProjects =
    activeCategory === 'all'
      ? visibleProjects
      : visibleProjects.filter((p) => p.category === activeCategory);

  const categories = ['all', ...Array.from(new Set(visibleProjects.map((p) => p.category)))];

  return (
    <section id="projects" className="bg-google-workspace/70 py-20 dark:bg-background sm:py-28">
      <div className="container">
        <SectionHeading
          icon={<FolderGit2 className="h-4 w-4" />}
          title={featuredOnly ? t('projects.title') : t('projects.allTitle')}
          subtitle={t('projects.subtitle')}
          level={featuredOnly ? 'h2' : 'h1'}
        />

        {/* Category filter */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const Icon =
              cat === 'all' ? FolderGit2 : categoryIcons[cat as keyof typeof categoryIcons];
            const count =
              cat === 'all'
                ? visibleProjects.length
                : visibleProjects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all',
                  activeCategory === cat
                    ? 'border-google-blue bg-google-blue text-white shadow-google-sm'
                    : 'border-google-border bg-card text-muted-foreground shadow-google-sm hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent'
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {t(`projects.categories.${cat}`)}
                <span className="ml-1 text-xs opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const Icon = categoryIcons[project.category];
            return (
              <motion.article
                key={project.id}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                transition={{
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  duration: shouldReduceMotion ? 0 : 0.3,
                }}
                className="workspace-card workspace-card-hover group relative flex flex-col overflow-hidden"
              >
                {/* Image / product header */}
                <div className="relative h-48 overflow-hidden bg-google-blue-bg/60 dark:bg-accent">
                  {project.image ? (
                    <SafeImage
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      fallback={
                        <div className="flex h-full w-full items-center justify-center">
                          <Icon className="h-16 w-16 text-google-blue/45" />
                        </div>
                      }
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <Icon className="h-16 w-16 text-google-blue/45" />
                    </div>
                  )}

                  {/* Featured badge */}
                  {project.featured && (
                    <div className="absolute right-3 top-3">
                      <span className="rounded-full border border-google-yellow/30 bg-google-yellow-bg px-2.5 py-0.5 text-xs font-bold text-google-yellow backdrop-blur-sm dark:bg-google-yellow/15">
                        {t('common.featured')}
                      </span>
                    </div>
                  )}

                  {/* Category badge */}
                  <div className="absolute left-3 top-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold capitalize backdrop-blur-sm dark:bg-accent',
                        categoryColors[project.category]
                      )}
                    >
                      <Icon className="h-3 w-3" />
                      {t(`projects.categories.${project.category}`)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-2 text-lg font-bold transition-colors group-hover:text-google-blue">
                    {project.title}
                  </h3>
                  <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                    {getText(project.shortDescription, locale)}
                  </p>

                  {/* Technologies */}
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-google-blue-bg px-2.5 py-0.5 text-xs font-semibold text-google-blue dark:bg-accent"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="mt-auto flex flex-wrap items-center gap-2">
                    {project.githubUrl && (
                      <LinkButton href={project.githubUrl} external variant="outline" size="sm">
                        <Github className="h-3.5 w-3.5" />
                        {t('projects.viewCode')}
                      </LinkButton>
                    )}
                    {project.liveUrl && (
                      <LinkButton href={project.liveUrl} external variant="primary" size="sm">
                        <ExternalLink className="h-3.5 w-3.5" />
                        {t('projects.viewLive')}
                      </LinkButton>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="ml-auto text-xs font-bold text-google-blue hover:underline"
                    >
                      {t('projects.viewDetails')} →
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {featuredOnly && (
          <div className="mt-10 flex justify-center">
            <LinkButton href="/projects" variant="outline" size="lg">
              {t('projects.viewAll')}
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>
        )}
      </div>
    </section>
  );
}
