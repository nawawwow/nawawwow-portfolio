import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, ExternalLink } from '@/components/ui/Icon';
import { isRoutablePost, routablePublishedPosts } from '@/lib/content';
import { formatDateLong } from '@/lib/utils';
import { getServerLocale } from '@/lib/server-locale';
import { getText, translate } from '@/lib/i18n';

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export async function generateStaticParams() {
  return routablePublishedPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const post = routablePublishedPosts.find((p) => p.slug === slug);
  if (!post) return {};
  const locale = await getServerLocale();
  return {
    title: getText(post.title, locale),
    description: getText(post.excerpt, locale),
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = routablePublishedPosts.find((p) => p.slug === slug);
  if (!post || !isRoutablePost(post.slug)) notFound();

  const locale = await getServerLocale();
  const t = (path: string) => translate(path, locale);
  const title = getText(post.title, locale);

  return (
    <article className="container max-w-3xl py-20 sm:py-28">
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-google-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground shadow-google-sm transition-colors hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('blog.backToBlog')}
      </Link>

      <header className="mb-8">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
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

        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-google-blue-bg px-2.5 py-0.5 text-xs font-semibold text-google-blue dark:bg-accent"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <p>
            Hi everyone, I&apos;m Ahmad Nawawi, a web enthusiast and Software Engineering student at
            Institut Teknologi Telkom Purwokerto. Six months ago, I completed the Bangkit Academy
            2023 program, a Google-led tech academy that transformed my perspective on cloud
            computing, teamwork, and personal growth.
          </p>
          <p>
            In this article, I want to share my journey after Bangkit — the lessons learned, the
            challenges faced, and the exciting path forward. If you&apos;re a student considering
            Bangkit or a recent graduate, I hope my story provides some useful insights.
          </p>

          <h2 className="text-xl font-bold text-foreground">The Bangkit Experience</h2>
          <p>
            Bangkit was an intense 6-month program that combined technical learning (Cloud
            Computing, in my case) with soft skills development. The cohort structure, mentorship
            from Google engineers, and capstone project experience were truly unique.
          </p>
          <p>
            As Team Lead for the FeedPicker capstone — an AI-integrated feedback tool for SMEs — I
            learned invaluable lessons about leadership, project management, and cross-functional
            collaboration. We had 6 members from different disciplines (ML, Mobile, Cloud), and
            coordinating across those boundaries was a masterclass in itself.
          </p>

          <h2 className="text-xl font-bold text-foreground">Post-Bangkit: 6 Months In</h2>
          <p>
            Graduating with Distinction (Top Graduate) felt amazing, but the real test was what came
            next. Here are the major themes of my post-Bangkit life:
          </p>

          <h3 className="text-lg font-semibold text-foreground">1. Career Direction Clarity</h3>
          <p>
            Before Bangkit, I was exploring web development and React. After Bangkit, I knew I
            wanted to pursue R&amp;D engineering and systems-level work. This clarity led me to my
            current role as a Simulator Developer at PT. Falah Inovasi Teknologi.
          </p>

          <h3 className="text-lg font-semibold text-foreground">
            2. Cloud Computing as a Superpower
          </h3>
          <p>
            The Google Cloud Platform knowledge I gained became immediately applicable. I now
            regularly work with Cloud Run, Storage, and VM instances — both in my job and for side
            projects.
          </p>

          <h3 className="text-lg font-semibold text-foreground">3. Community Building</h3>
          <p>
            Inspired by Bangkit&apos;s community spirit, I doubled down on Komunitas Wibu TUP, which
            I had founded a year earlier. The community grew to 211 members, and we ran multiple
            events including seminars and meetups with industry partners.
          </p>

          <h2 className="text-xl font-bold text-foreground">Looking Forward</h2>
          <p>
            I&apos;m now focused on deepening my expertise in simulation systems and aviation
            technology. The R&amp;D work I do at PT. Falah is challenging but incredibly rewarding.
            My next big goal is to contribute to open-source simulation tools and eventually mentor
            the next cohort of Bangkit students.
          </p>

          <p>
            To anyone reading this who&apos;s about to start or finish Bangkit: take every
            opportunity to learn from your cohort, embrace the discomfort of growth, and remember
            that the program is just the beginning. The real journey is what you build afterward.
          </p>

          <p>
            Thanks for reading! Feel free to reach out on LinkedIn if you have questions or want to
            chat about your own journey.
          </p>

          <div className="workspace-card mt-8 p-6">
            <p className="text-sm font-medium text-foreground">
              {t('blog.originallyPublished')} ·{' '}
              <a
                href="https://www.linkedin.com/pulse/life-after-bangkit-journey-growth-innovation-ahmad-nawawi-sdcac"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-google-blue hover:underline"
              >
                {t('blog.readLinkedIn')} <ExternalLink className="h-3 w-3" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
