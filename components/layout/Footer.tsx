'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail, Twitter, Instagram, ArrowUp } from '@/components/ui/Icon';
import { useReducedMotion } from 'framer-motion';
import { useLocale } from '@/components/providers/LocaleProvider';
import { personal } from '@/data/personal';
import { getText } from '@/lib/i18n';

const navLinks = [
  { href: '/', key: 'nav.home' },
  { href: '/#about', key: 'nav.about' },
  { href: '/#projects', key: 'nav.projects' },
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

  return (
    <footer className="border-t border-google-border bg-card">
      <div className="container py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* About */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-google-border bg-card text-sm font-extrabold text-google-blue shadow-google-sm">
                AN
              </div>
              <span>{personal.name}</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              {getText(personal.role, locale)} {t('footer.basedIn')}{' '}
              {getText(personal.location, locale)}. {t('footer.building')}
            </p>
            <div className="flex items-center gap-2">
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
                href={personal.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </Link>
              <Link
                href={personal.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link
                href={personal.social.email}
                className="rounded-full p-2 transition-colors hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">{t('footer.getInTouch')}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href={personal.social.email}
                  className="transition-colors hover:text-foreground"
                >
                  {personal.email}
                </Link>
              </li>
              <li>
                <Link
                  href={`tel:${personal.phone.replace(/\s/g, '')}`}
                  className="transition-colors hover:text-foreground"
                >
                  {personal.phone}
                </Link>
              </li>
              <li>{getText(personal.location, locale)}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {year} {personal.name}. {t('footer.allRights')}
          </p>
          <p className="text-xs text-muted-foreground">
            {t('footer.builtWith')} <span className="text-google-red">heart</span>
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-google-border px-3 py-1.5 text-xs font-semibold transition-colors hover:border-google-blue hover:bg-google-blue-bg hover:text-google-blue dark:hover:bg-accent"
          >
            <ArrowUp className="h-3 w-3" />
            {t('footer.backToTop')}
          </button>
        </div>
      </div>
    </footer>
  );
}
