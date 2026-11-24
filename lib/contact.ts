import { z } from 'zod';
import type { Locale } from '@/lib/i18n';

export const contactSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  subject: z.string().trim().min(5),
  message: z.string().trim().min(10),
});

export type ContactMessage = z.infer<typeof contactSchema>;

export function buildMailtoUrl(recipient: string, data: ContactMessage): string {
  const params = new URLSearchParams({
    subject: data.subject,
    body: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
  });

  return `${recipient}?${params.toString()}`;
}

export const SERVICE_TYPE_VALUES = ['web-mvp', 'realtime-desktop', 'audit-cloud', 'other'] as const;
export const TIMELINE_VALUES = ['under-1-month', '1-3-months', 'flexible'] as const;

export type ProjectServiceType = (typeof SERVICE_TYPE_VALUES)[number];
export type ProjectTimeline = (typeof TIMELINE_VALUES)[number];

export const projectBriefSchema = z.object({
  name: z.string().trim().min(2),
  organization: z.string().trim().optional(),
  contactInfo: z.string().trim().min(5),
  serviceType: z.enum(SERVICE_TYPE_VALUES),
  timeline: z.enum(TIMELINE_VALUES),
  message: z.string().trim().min(10),
});

export type ProjectBrief = z.infer<typeof projectBriefSchema>;

const SERVICE_LABELS: Record<ProjectServiceType, { en: string; id: string }> = {
  'web-mvp': { en: 'Web App & SaaS MVP', id: 'Web App & SaaS MVP' },
  'realtime-desktop': {
    en: 'Real-Time Dashboard & Desktop App',
    id: 'Dashboard Real-Time & Aplikasi Desktop',
  },
  'audit-cloud': {
    en: 'Technical Audit, API & Cloud Setup',
    id: 'Audit Teknis, API & Setup Cloud',
  },
  other: { en: 'Other / Custom Engineering', id: 'Lainnya / Proyek Kustom' },
};

const TIMELINE_LABELS: Record<ProjectTimeline, { en: string; id: string }> = {
  'under-1-month': { en: 'Under 1 month', id: 'Kurang dari 1 bulan' },
  '1-3-months': { en: '1–3 months', id: '1–3 bulan' },
  flexible: { en: 'Flexible / Exploring', id: 'Fleksibel / Masih eksplorasi' },
};

export function formatProjectBrief(data: ProjectBrief, locale: Locale = 'en'): string {
  const serviceLabel = SERVICE_LABELS[data.serviceType][locale];
  const timelineLabel = TIMELINE_LABELS[data.timeline][locale];
  const orgSuffix = data.organization ? ` (${data.organization})` : '';

  if (locale === 'id') {
    return [
      `Halo Ahmad, saya ingin mendiskusikan proyek baru:`,
      ``,
      `Nama: ${data.name}${orgSuffix}`,
      `Kontak: ${data.contactInfo}`,
      `Layanan: ${serviceLabel}`,
      `Target Waktu: ${timelineLabel}`,
      ``,
      `Ringkasan Proyek:`,
      data.message,
    ].join('\n');
  }

  return [
    `Hi Ahmad, I'd like to discuss a new project:`,
    ``,
    `Name: ${data.name}${orgSuffix}`,
    `Contact: ${data.contactInfo}`,
    `Service: ${serviceLabel}`,
    `Target Timeline: ${timelineLabel}`,
    ``,
    `Project Brief:`,
    data.message,
  ].join('\n');
}

export function buildWhatsAppUrl(
  phoneDigits: string,
  data: ProjectBrief,
  locale: Locale = 'en'
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const text = formatProjectBrief(data, locale);
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(text)}`;
}

export function buildQuickWhatsAppUrl(phoneDigits: string, locale: Locale = 'en'): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const greeting =
    locale === 'id'
      ? 'Halo Ahmad, saya melihat portfolio Anda di nawawwow.my.id dan ingin berdiskusi mengenai proyek.'
      : "Hi Ahmad, I saw your portfolio at nawawwow.my.id and I'd love to discuss a project.";
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(greeting)}`;
}

export function buildProjectMailtoUrl(
  recipient: string,
  data: ProjectBrief,
  locale: Locale = 'en'
): string {
  const serviceLabel = SERVICE_LABELS[data.serviceType][locale];
  const subject =
    locale === 'id'
      ? `Diskusi Proyek: ${serviceLabel} — ${data.name}`
      : `Project Inquiry: ${serviceLabel} — ${data.name}`;
  const body = formatProjectBrief(data, locale);
  const params = new URLSearchParams({ subject, body });
  return `${recipient}?${params.toString()}`;
}
