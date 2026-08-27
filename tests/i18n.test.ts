import { describe, expect, it } from 'vitest';
import { getText, resolveLocale, translate } from '../lib/i18n';

describe('locale helpers', () => {
  it('accepts supported locales and falls back safely', () => {
    expect(resolveLocale('id')).toBe('id');
    expect(resolveLocale('en')).toBe('en');
    expect(resolveLocale('fr')).toBe('en');
  });

  it('resolves translations and localized data', () => {
    expect(translate('nav.about', 'id')).toBe('Tentang');
    expect(translate('nav.about', 'en')).toBe('About');
    expect(getText({ en: 'English', id: 'Indonesia' }, 'id')).toBe('Indonesia');
    expect(translate('missing.key', 'en')).toBe('missing.key');
  });
});
