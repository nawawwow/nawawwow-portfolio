'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, Download, Github, Linkedin, Mail } from '@/components/ui/Icon';
import { personal } from '@/data/personal';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { useLocale } from '@/components/providers/LocaleProvider';

const navLinks = [
  { href: '/', key: 'nav.home' },
  { href: '/#about', key: 'nav.about' },
  { href: '/#skills', key: 'nav.skills' },
  { href: '/#experience', key: 'nav.experience' },
  { href: '/#projects', key: 'nav.projects' },
  { href: '/#education', key: 'nav.education' },
  { href: '/blog', key: 'nav.blog' },
  { href: '/#contact', key: 'nav.contact' },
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
    const onScroll = () => setScrolled(window.scrollY > 20);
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

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-google-border/80 bg-card/90 shadow-google-sm backdrop-blur-md supports-[backdrop-filter]:bg-card/80'
          : 'bg-transparent'
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2 font-bold transition-colors hover:text-google-blue"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-google-border bg-card text-sm font-extrabold text-google-blue shadow-google-sm transition-all group-hover:border-google-blue group-hover:bg-google-blue-bg">
            AN
          </div>
          <span className="hidden text-sm sm:inline-block">{personal.shortName}</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent',
                    pathname === link.href && 'bg-google-blue-bg text-google-blue dark:bg-accent'
                  )}
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-1">
          {/* Social links (desktop) */}
          <div className="hidden items-center gap-1 md:flex">
            <Link
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </Link>
            <Link
              href={personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </Link>
            <Link
              href={personal.social.email}
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </Link>
          </div>

          <LanguageSwitcher />
          <ThemeToggle />

          {/* Resume button (desktop) */}
          <Link
            href="https://nawawwow.my.id/curriculum-vitae.html"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 hidden items-center gap-2 rounded-full bg-google-blue px-4 py-2 text-sm font-semibold text-white shadow-google-sm transition-all hover:bg-google-blue-dark hover:shadow-google-md md:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>CV</span>
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            ref={toggleRef}
            onClick={() => (isOpen ? closeMenu() : setIsOpen(true))}
            className="ml-1 rounded-full border border-google-border bg-card p-2 shadow-google-sm transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent lg:hidden"
            aria-label={locale === 'id' ? 'Buka menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="overflow-hidden border-t border-google-border bg-card/95 shadow-google-sm backdrop-blur-md lg:hidden"
          >
            <nav className="container py-4">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="block rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
                    >
                      {t(link.key)}
                    </Link>
                  </li>
                ))}
                <li className="mt-2 flex items-center gap-2 px-3 pt-2">
                  <Link
                    href={personal.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full p-2 transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" />
                  </Link>
                  <Link
                    href={personal.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full p-2 transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </Link>
                  <Link
                    href={personal.social.email}
                    className="rounded-full p-2 transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
                    aria-label="Email"
                  >
                    <Mail className="h-4 w-4" />
                  </Link>
                </li>
                <li className="px-3">
                  <Link
                    href="https://nawawwow.my.id/curriculum-vitae.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-google-blue px-4 py-2 text-sm font-semibold text-white shadow-google-sm transition-all hover:bg-google-blue-dark"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{t('hero.downloadCV')}</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
