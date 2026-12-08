import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Check, ExternalLink, Github } from '@/components/ui/Icon';
import { projects } from '@/data/projects';
import { getServerLocale } from '@/lib/server-locale';
import { getText, translate } from '@/lib/i18n';
import { formatDate } from '@/lib/utils';
import { getAvailableProjectImages } from '@/lib/project-assets';
import { ProjectPreviewVisual } from '@/components/ui/ProjectPreviewVisual';
import { LinkButton } from '@/components/ui/Button';

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const locale = await getServerLocale();
  return {
    title: project.title,
    description: getText(project.shortDescription, locale),
  };
}

export default async function ProjectDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const locale = await getServerLocale();
  const t = (path: string) => translate(path, locale);
  const availableImages = getAvailableProjectImages();

  return (
    <article className="container max-w-5xl pb-20 pt-28 sm:pb-28 sm:pt-32">
      <Link
        href="/projects"
        className="mb-8 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-muted-foreground shadow-google-sm transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t('common.backToProjects')}</span>
      </Link>

      <header className="mb-8">
        <div className="mb-3 flex flex-wrap items-center gap-2.5 text-xs text-muted-foreground">
          <span className="rounded-full bg-brand-100 px-3 py-1 font-medium text-brand-800 dark:bg-accent dark:text-brand-300">
            {t(`projects.categories.${project.category}`)}
          </span>
          {project.status === 'wip' && (
            <span className="rounded-full bg-amber-100 px-3 py-1 font-mono font-semibold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
              {t('projects.wipBadge')}
            </span>
          )}
          <span className="font-mono">{getText(project.context, locale)}</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
            {formatDate(project.date, locale)}
          </span>
        </div>

        <h1 className="text-balance font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]">
          {project.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {getText(project.shortDescription, locale)}
        </p>
      </header>

      {/* Hero Product Visual */}
      <div className="workspace-card mb-6 h-[280px] overflow-hidden sm:h-[380px]">
        <ProjectPreviewVisual
          visualType={project.visualType}
          title={project.title}
          imageSrc={availableImages[project.slug]}
        />
      </div>

      {/* KPI Metrics Bar */}
      {project.metrics.length > 0 && (
        <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.value} className="workspace-card p-4 sm:p-5">
              <div className="font-mono text-lg font-semibold text-brand-700 dark:text-brand-300 sm:text-xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                {getText(metric.label, locale)}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {project.caseStudy ? (
            <>
              <section className="workspace-card p-6">
                <h2 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                  {t('projects.challenge')}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {getText(project.caseStudy.challenge, locale)}
                </p>
              </section>

              <section className="workspace-card p-6">
                <h2 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                  {t('projects.architecture')}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {getText(project.caseStudy.architecture, locale)}
                </p>
              </section>

              <section className="workspace-card p-6">
                <h2 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                  {t('projects.outcome')}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {getText(project.caseStudy.outcome, locale)}
                </p>
              </section>
            </>
          ) : (
            <section className="workspace-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                {t('common.aboutProject')}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {getText(project.longDescription, locale)}
              </p>
            </section>
          )}

          <section className="workspace-card p-6">
            <h2 className="font-display text-lg font-semibold text-foreground sm:text-xl">
              {t('common.highlights')}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground sm:text-base">
              {getText(project.highlights, locale).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-300" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="workspace-card p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('common.role')}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-foreground">
              {getText(project.role, locale)}
            </p>

            <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('common.category')}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-foreground">
              {t(`projects.categories.${project.category}`)}
            </p>
          </div>

          <div className="workspace-card p-6">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('common.techStack')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-800 dark:bg-accent dark:text-brand-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.githubUrl || project.liveUrl) && (
            <div className="workspace-card flex flex-col gap-2.5 p-6">
              {project.liveUrl && (
                <LinkButton href={project.liveUrl} external variant="primary" size="md">
                  <ExternalLink className="h-4 w-4" />
                  <span>{t('common.viewLive')}</span>
                </LinkButton>
              )}
              {project.githubUrl && (
                <LinkButton href={project.githubUrl} external variant="outline" size="md">
                  <Github className="h-4 w-4" />
                  <span>{t('common.viewCode')}</span>
                </LinkButton>
              )}
            </div>
          )}
        </aside>
      </div>

      {/* Bottom Client Conversion CTA */}
      <section className="workspace-card mt-12 border-brand-200 bg-brand-50/80 p-6 dark:border-brand-400/20 dark:bg-accent/50 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
              {t('projects.similarCtaTitle')}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {t('projects.similarCtaSubtitle')}
            </p>
          </div>
          <LinkButton href="/#contact" variant="primary" size="lg" className="shrink-0">
            <span>{t('hero.startProject')}</span>
            <ArrowRight className="h-4 w-4" />
          </LinkButton>
        </div>
      </section>
    </article>
  );
}
