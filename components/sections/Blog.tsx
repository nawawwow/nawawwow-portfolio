'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { Newspaper, Calendar, Clock, ArrowRight, BookOpen } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LinkButton } from '@/components/ui/Button';
import { getLatestPosts } from '@/lib/content';
import { formatDateLong } from '@/lib/utils';
import { useLocale } from '@/components/providers/LocaleProvider';
import { SafeImage } from '@/components/ui/SafeImage';
import { getText } from '@/lib/i18n';

export function Blog() {
  const recentPosts = getLatestPosts(3);
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-google-workspace/70 py-20 dark:bg-background sm:py-28">
      <div className="container">
        <SectionHeading
          icon={<Newspaper className="h-4 w-4" />}
          title={t('blog.title')}
          subtitle={t('blog.subtitle')}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post, idx) => {
            const title = getText(post.title, locale);
            const excerpt = getText(post.excerpt, locale);

            return (
              <motion.article
                key={post.slug}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: shouldReduceMotion ? 0 : idx * 0.1,
                  duration: shouldReduceMotion ? 0 : 0.4,
                }}
                className="workspace-card workspace-card-hover group flex flex-col overflow-hidden"
              >
                <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
                  {/* Cover */}
                  <div className="relative h-40 overflow-hidden bg-google-blue-bg dark:bg-accent">
                    {post.cover ? (
                      <SafeImage
                        src={post.cover}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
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
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-2 text-base font-bold transition-colors group-hover:text-google-blue">
                      {title}
                    </h3>
                    <p className="mb-4 line-clamp-2 flex-1 text-sm text-muted-foreground">
                      {excerpt}
                    </p>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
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
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <LinkButton href="/blog" variant="outline" size="lg">
            {t('blog.viewAll')}
            <ArrowRight className="h-4 w-4" />
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
