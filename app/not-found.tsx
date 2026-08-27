'use client';

import Link from 'next/link';
import { Home, ArrowLeft } from '@/components/ui/Icon';
import { useLocale } from '@/components/providers/LocaleProvider';

export default function NotFound() {
  const { t } = useLocale();

  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-7xl font-extrabold text-google-blue sm:text-8xl">404</h1>
      <h2 className="mt-4 text-2xl font-bold sm:text-3xl">{t('common.pageNotFound')}</h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
        {t('common.pageNotFoundDescription')}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-google-blue px-4 py-2 text-sm font-semibold text-white shadow-google-sm transition-colors hover:bg-google-blue-dark"
        >
          <Home className="h-4 w-4" />
          {t('common.backHome')}
        </Link>
        <button
          type="button"
          onClick={() => history.back()}
          className="inline-flex items-center gap-2 rounded-full border border-google-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('common.goBack')}
        </button>
      </div>
    </div>
  );
}
