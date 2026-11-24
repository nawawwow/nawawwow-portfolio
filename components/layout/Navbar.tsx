'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Menu, Whatsapp, X } from '@/components/ui/Icon';
import { personal } from '@/data/personal';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { LinkButton } from '@/components/ui/Button';
import { useLocale } from '@/components/providers/LocaleProvider';
import { buildQuickWhatsAppUrl } from '@/lib/contact';

const desktopNavLinks = [
  { href: '/#work', key: 'nav.work' },
  { href: '/#services', key: 'nav.services' },
  { href: '/about', key: 'nav.about' },
  { href: '/#contact', key: 'nav.contact' },
];

const mobileNavLinks = [
  ...desktopNavLinks,
  { href: '/projects', key: 'nav.projects' },
  { href: '/blog', key: 'nav.blog' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    const focusFrame = window.requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.cancelAnimationFrame(focusFrame);
    };
  }, [closeMenu, isOpen]);

  const quickWhatsAppUrl = buildQuickWhatsAppUrl(personal.whatsappNumber, locale);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-200',
        scrolled
          ? 'border-b border-border/80 bg-card/90 shadow-google-sm backdrop-blur-md supports-[backdrop-filter]:bg-card/80'
          : 'bg-background/70 backdrop-blur-sm'
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-4">
        {/* Brand Monogram */}
        <Link
          href="/"
          className="group inline-flex min-h-[44px] items-center gap-2.5 font-display font-semibold text-foreground transition-colors hover:text-brand-700 dark:hover:text-brand-300"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 font-mono text-xs font-bold text-brand-700 shadow-sm transition-colors group-hover:border-brand-500 group-hover:bg-brand-600 group-hover:text-white dark:border-brand-400/25 dark:bg-accent dark:text-brand-300">
            AN
          </span>
          <span className="text-sm tracking-tight">{personal.name}</span>
        </Link>

        {/* Focused 4-Link Desktop Nav */}
        <nav className="hidden md:flex" aria-label="Main navigation">
          <ul className="flex items-center gap-1">
            {desktopNavLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-accent dark:hover:text-brand-300',
                      isActive && 'bg-brand-100 text-brand-800 dark:bg-accent dark:text-brand-300'
                    )}
                  >
                    {t(link.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Controls + Single Primary CTA */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />

          <LinkButton
            href="/#contact"
            variant="primary"
            size="md"
            className="hidden sm:inline-flex"
          >
            <span>{t('nav.startProject')}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </LinkButton>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            ref={toggleRef}
            onClick={() => (isOpen ? closeMenu() : setIsOpen(true))}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-google-sm transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300 md:hidden"
            aria-label={locale === 'id' ? 'Buka menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="overflow-hidden border-t border-border bg-card/95 shadow-google-md backdrop-blur-md md:hidden"
          >
            <nav className="container py-4" aria-label="Mobile navigation">
              <ul className="flex flex-col gap-1">
                {mobileNavLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium text-foreground transition-colors hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-accent dark:hover:text-brand-300"
                    >
                      {t(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
                <div className="flex items-center gap-2">
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-brand-700 transition-colors hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-accent"
                  >
                    <Whatsapp className="h-4 w-4" />
                  </a>
                  <a
                    href={personal.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:text-brand-700 dark:hover:text-brand-300"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={personal.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:text-brand-700 dark:hover:text-brand-300"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>

                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand-600 px-5 text-sm font-medium text-white shadow-google-sm transition-colors hover:bg-brand-700 dark:bg-brand-500"
                >
                  <span>{t('nav.startProject')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
