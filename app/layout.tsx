import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Fira_Code, Inter, Outfit } from 'next/font/google';
import { Providers } from './providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { personal } from '@/data/personal';
import { LOCALE_COOKIE, resolveLocale, type Locale } from '@/lib/i18n';
import { siteUrl } from '@/lib/site';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-ui',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const locale = resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const role = personal.role[locale];
  const description = personal.shortBio[locale];

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${personal.name} — ${role}`,
      template: `%s — ${personal.name}`,
    },
    description,
    keywords: [
      'Ahmad Nawawi',
      'nawawwow',
      'Full-Stack Software Engineer',
      'Software Engineer',
      'Simulator Developer',
      'React Developer',
      'TypeScript',
      'Next.js',
      'Node.js',
      'Electron.js',
      'C++',
      'Google Cloud',
      'Telkom University',
      'Portfolio',
    ],
    authors: [{ name: personal.name, url: siteUrl }],
    creator: personal.name,
    icons: { icon: '/icon.svg' },
    openGraph: {
      type: 'website',
      locale: locale === 'id' ? 'id_ID' : 'en_US',
      url: siteUrl,
      title: `${personal.name} — ${role}`,
      description,
      siteName: `${personal.name} Portfolio`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${personal.name} — ${role}`,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const locale: Locale = resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value);

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${outfit.variable} ${inter.variable} ${firaCode.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Providers initialLocale={locale}>
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
