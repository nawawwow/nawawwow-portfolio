'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { MotionConfig } from 'framer-motion';
import { ReactNode } from 'react';
import { LocaleProvider } from '@/components/providers/LocaleProvider';
import type { Locale } from '@/lib/i18n';

export function Providers({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale: Locale;
}) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">
        <LocaleProvider initialLocale={initialLocale}>{children}</LocaleProvider>
      </MotionConfig>
    </NextThemesProvider>
  );
}
