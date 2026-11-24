'use client';

import Link from 'next/link';
import { ArrowUp, Download, Github, Linkedin, Mail, Whatsapp } from '@/components/ui/Icon';
import { useReducedMotion } from 'framer-motion';
import { useLocale } from '@/components/providers/LocaleProvider';
import { personal } from '@/data/personal';
import { getText } from '@/lib/i18n';
import { buildQuickWhatsAppUrl } from '@/lib/contact';

const navLinks = [
  { href: '/#work', key: 'nav.work' },
  { href: '/#services', key: 'nav.services' },
  { href: '/about', key: 'nav.about' },
  { href: '/projects', key: 'nav.projects' },
  { href: '/blog', key: 'nav.blog' },
  { href: '/#contact', key: 'nav.contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const { locale, t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  const quickWhatsAppUrl = buildQuickWhatsAppUrl(personal.whatsappNumber, locale);

  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="space-y-3 md:col-span-5">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2.5 font-display font-semibold text-foreground"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 font-mono text-xs font-bold text-brand-700 dark:border-brand-400/25 dark:bg-accent dark:text-brand-300">
                AN
              </span>
              <span>{personal.name}</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {getText(personal.role, locale)} {t('footer.basedIn')}{' '}
              {getText(personal.location, locale)}. {t('footer.building')}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-700 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
                aria-label="WhatsApp"
              >
                <Whatsapp className="h-4 w-4" />
              </a>
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-700 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-700 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={personal.social.email}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-700 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="mb-3 font-display text-sm font-semibold text-foreground">
              {t('footer.quickLinks')}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-sm text-muted-foreground transition-colors hover:text-brand-700 dark:hover:text-brand-300"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & CV */}
          <div className="md:col-span-4">
            <h3 className="mb-3 font-display text-sm font-semibold text-foreground">
              {t('footer.getInTouch')}
            </h3>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-brand-700 dark:hover:text-brand-300"
                >
                  <Whatsapp className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                  <span>{personal.phone} (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={personal.social.email}
                  className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-brand-700 dark:hover:text-brand-300"
                >
                  <Mail className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                  <span>{personal.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-brand-700 dark:hover:text-brand-300"
                >
                  <Download className="h-3.5 w-3.5 text-brand-600 dark:text-brand-300" />
                  <span>{t('hero.downloadCV')} (PDF)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {year} {personal.name}. {t('footer.allRights')}
          </p>
          <p className="text-xs text-muted-foreground">{t('footer.builtWith')}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-background px-4 text-xs font-medium text-foreground transition-colors hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 active:scale-[0.98] dark:hover:bg-accent dark:hover:text-brand-300"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{t('footer.backToTop')}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
