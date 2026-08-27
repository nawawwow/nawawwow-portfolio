import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, Github, Calendar } from '@/components/ui/Icon';
import { projects } from '@/data/projects';
import { getServerLocale } from '@/lib/server-locale';
import { getText, translate } from '@/lib/i18n';
import { formatDate } from '@/lib/utils';
import { SafeImage } from '@/components/ui/SafeImage';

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

  return (
    <article className="container max-w-4xl py-20 sm:py-28">
      <Link
        href="/#projects"
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-google-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground shadow-google-sm transition-colors hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('common.backToProjects')}
      </Link>

      <header className="mb-8">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3 text-google-blue" />
            {formatDate(project.date, locale)}
          </span>
          <span className="rounded-full bg-google-blue-bg px-2.5 py-0.5 font-semibold capitalize text-google-blue dark:bg-accent">
            {t(`projects.categories.${project.category}`)}
          </span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {project.title}
        </h1>

        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          {getText(project.shortDescription, locale)}
        </p>
      </header>

      {/* Cover image */}
      <div className="workspace-card relative mb-8 h-64 overflow-hidden bg-google-blue-bg dark:bg-accent">
        {project.image ? (
          <SafeImage
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            fallback={
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-7xl font-bold text-google-blue/40">
                  {project.title.charAt(0)}
                </span>
              </div>
            }
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-7xl font-bold text-google-blue/40">
              {project.title.charAt(0)}
            </span>
          </div>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section>
            <h2 className="mb-3 text-xl font-bold">{t('common.aboutProject')}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {getText(project.longDescription, locale)}
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold">{t('common.highlights')}</h2>
            <ul className="ml-4 list-disc space-y-2 text-sm text-muted-foreground sm:text-base">
              {getText(project.highlights, locale).map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </section>

          {/* Links */}
          <section className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-google-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
              >
                <Github className="h-4 w-4" />
                {t('common.viewCode')}
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-google-blue px-4 py-2 text-sm font-semibold text-white shadow-google-sm transition-colors hover:bg-google-blue-dark"
              >
                <ExternalLink className="h-4 w-4" />
                {t('common.viewLive')}
              </a>
            )}
          </section>
        </div>

        <aside className="space-y-4">
          <div className="workspace-card p-6">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {t('common.techStack')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-google-blue-bg px-2.5 py-1 text-xs font-semibold text-google-blue dark:bg-accent"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="workspace-card p-6">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {t('common.category')}
            </h3>
            <p className="text-sm capitalize">{t(`projects.categories.${project.category}`)}</p>
          </div>
        </aside>
      </div>
    </article>
  );
}
