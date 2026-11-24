import { describe, expect, it } from 'vitest';
import {
  buildMailtoUrl,
  buildProjectMailtoUrl,
  buildQuickWhatsAppUrl,
  buildWhatsAppUrl,
  contactSchema,
  formatProjectBrief,
  projectBriefSchema,
} from '../lib/contact';

describe('contact mailto fallback', () => {
  it('encodes the validated message into a draft without sending it', () => {
    const url = buildMailtoUrl('mailto:test@example.com', {
      name: 'A & B',
      email: 'visitor@example.com',
      subject: 'Portfolio question',
      message: 'Hello, please call me when available.',
    });
    const query = new URLSearchParams(url.split('?')[1]);

    expect(url.startsWith('mailto:test@example.com?')).toBe(true);
    expect(query.get('subject')).toBe('Portfolio question');
    expect(query.get('body')).toContain('Name: A & B');
    expect(query.get('body')).toContain('Email: visitor@example.com');
  });

  it('rejects whitespace-only values and trims accepted values', () => {
    expect(
      contactSchema.safeParse({
        name: '  ',
        email: 'visitor@example.com',
        subject: 'Hello',
        message: '          ',
      }).success
    ).toBe(false);

    const result = contactSchema.parse({
      name: '  Visitor  ',
      email: ' visitor@example.com ',
      subject: ' Hello ',
      message: ' A useful message. ',
    });
    expect(result).toEqual({
      name: 'Visitor',
      email: 'visitor@example.com',
      subject: 'Hello',
      message: 'A useful message.',
    });
  });
});

describe('zero-friction project scoping brief', () => {
  const sampleBrief = {
    name: 'Budi Santoso',
    organization: 'PT Nusantara Digital',
    contactInfo: 'budi@nusantara.id',
    serviceType: 'web-mvp' as const,
    timeline: '1-3-months' as const,
    message: 'We need a fast Next.js customer portal with real-time reporting.',
  };

  it('validates and trims structured project brief inputs', () => {
    expect(
      projectBriefSchema.safeParse({
        ...sampleBrief,
        name: ' ',
        message: 'short',
      }).success
    ).toBe(false);

    const parsed = projectBriefSchema.parse({
      ...sampleBrief,
      name: '  Budi Santoso  ',
      contactInfo: ' budi@nusantara.id ',
      message: '  We need a fast Next.js customer portal.  ',
    });

    expect(parsed.name).toBe('Budi Santoso');
    expect(parsed.contactInfo).toBe('budi@nusantara.id');
    expect(parsed.message).toBe('We need a fast Next.js customer portal.');
  });

  it('formats project briefs cleanly in English and Indonesian', () => {
    const enText = formatProjectBrief(sampleBrief, 'en');
    const idText = formatProjectBrief(sampleBrief, 'id');

    expect(enText).toContain('Name: Budi Santoso (PT Nusantara Digital)');
    expect(enText).toContain('Service: Web App & SaaS MVP');
    expect(enText).toContain('Target Timeline: 1–3 months');

    expect(idText).toContain('Nama: Budi Santoso (PT Nusantara Digital)');
    expect(idText).toContain('Layanan: Web App & SaaS MVP');
    expect(idText).toContain('Target Waktu: 1–3 bulan');
  });

  it('builds prefilled WhatsApp and email draft URLs safely', () => {
    const waUrl = buildWhatsAppUrl('+62 857-0180-3349', sampleBrief, 'en');
    const quickWaUrl = buildQuickWhatsAppUrl('6285701803349', 'id');
    const mailtoUrl = buildProjectMailtoUrl('mailto:nawawwow@gmail.com', sampleBrief, 'en');

    expect(waUrl.startsWith('https://wa.me/6285701803349?text=')).toBe(true);
    expect(decodeURIComponent(waUrl.split('text=')[1])).toContain('Budi Santoso');

    expect(quickWaUrl.startsWith('https://wa.me/6285701803349?text=')).toBe(true);
    expect(decodeURIComponent(quickWaUrl.split('text=')[1])).toContain('nawawwow.my.id');

    const query = new URLSearchParams(mailtoUrl.split('?')[1]);
    expect(mailtoUrl.startsWith('mailto:nawawwow@gmail.com?')).toBe(true);
    expect(query.get('subject')).toContain('Web App & SaaS MVP');
    expect(query.get('body')).toContain('PT Nusantara Digital');
  });
});
