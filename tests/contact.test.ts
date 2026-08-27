import { describe, expect, it } from 'vitest';
import { buildMailtoUrl, contactSchema } from '../lib/contact';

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
