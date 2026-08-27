import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calendar, Clock, ArrowRight } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { sortedPublishedPosts } from '@/lib/content';
import { formatDateLong } from '@/lib/utils';
import { getServerLocale } from '@/lib/server-locale';
import { translate } from '@/lib/i18n';
import { getText } from '@/lib/i18n';
import { SafeImage } from '@/components/ui/SafeImage';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();

  return {
    title: translate('blog.allTitle', locale),
    description: translate('blog.subtitle', locale),
  };
}

export default async function BlogListPage() {
  const locale = await getServerLocale();
  const t = (path: string) => translate(path, locale);

  return (
    <div className="container py-20 sm:py-28">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-google-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground shadow-google-sm transition-colors hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('common.backHome')}
      </Link>

      <SectionHeading
        icon={<BookOpen className="h-4 w-4" />}
        title={t('blog.allTitle')}
        subtitle={t('blog.subtitle')}
        level="h1"
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sortedPublishedPosts.map((post) => {
          const title = getText(post.title, locale);
          const excerpt = getText(post.excerpt, locale);

          return (
            <article
              key={post.slug}
              className="workspace-card workspace-card-hover group flex flex-col overflow-hidden"
            >
              <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
                <div className="relative h-40 overflow-hidden bg-google-blue-bg dark:bg-accent">
                  {post.cover ? (
                    <SafeImage
                      src={post.cover}
                      alt={title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                      fallback={
                        <div className="flex h-full w-full items-center justify-center">
                          <BookOpen className="h-12 w-12 text-google-blue/50" />
                        </div>
                      }
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <BookOpen className="h-12 w-12 text-google-blue/50" />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-2 text-lg font-bold transition-colors group-hover:text-google-blue">
                    {title}
                  </h3>
                  <p className="mb-4 line-clamp-3 flex-1 text-sm text-muted-foreground">
                    {excerpt}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-google-blue-bg px-2.5 py-0.5 text-xs font-semibold text-google-blue dark:bg-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-google-blue" />
                        {formatDateLong(post.date, locale)}
                      </span>
                      {post.readingTime && (
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3 text-google-blue" />
                          {post.readingTime} {t('blog.minRead')}
                        </span>
                      )}
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
