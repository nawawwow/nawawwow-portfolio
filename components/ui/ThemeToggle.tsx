'use client';

import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';
import { Moon, Sun } from '@/components/ui/Icon';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocale } from '@/components/providers/LocaleProvider';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false
  );

  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  if (!mounted) {
    return (
      <button
        type="button"
        className="rounded-full border border-google-border bg-card p-2 shadow-google-sm transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
        aria-label={t('theme.toggle')}
      >
        <Sun className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="relative rounded-full border border-google-border bg-card p-2 shadow-google-sm transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
      aria-label={nextTheme === 'light' ? t('theme.light') : t('theme.dark')}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === 'dark' ? (
          <motion.div
            key="moon"
            initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          >
            <Moon className="h-4 w-4" />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          >
            <Sun className="h-4 w-4" />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
