'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Languages, Check } from '@/components/ui/Icon';
import { useLocale } from '@/components/providers/LocaleProvider';
import type { Locale } from '@/lib/i18n';

export function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const { locale, setLocale } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const handleSelect = (newLocale: Locale) => {
    setLocale(newLocale);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-google-sm transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
        aria-label={locale === 'id' ? 'Ganti bahasa' : 'Change language'}
        aria-expanded={open}
        aria-controls="language-menu"
      >
        <Languages className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} aria-hidden="true" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -5 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.15 }}
              id="language-menu"
              role="menu"
              className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-border bg-popover shadow-google-md"
            >
              <button
                type="button"
                onClick={() => handleSelect('en')}
                role="menuitemradio"
                aria-checked={locale === 'en'}
                className="flex min-h-[44px] w-full items-center justify-between px-4 text-sm font-medium text-foreground transition-colors hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-accent dark:hover:text-brand-300"
              >
                <span>English</span>
                {locale === 'en' && (
                  <Check className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleSelect('id')}
                role="menuitemradio"
                aria-checked={locale === 'id'}
                className="flex min-h-[44px] w-full items-center justify-between px-4 text-sm font-medium text-foreground transition-colors hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-accent dark:hover:text-brand-300"
              >
                <span>Bahasa Indonesia</span>
                {locale === 'id' && (
                  <Check className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                )}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
