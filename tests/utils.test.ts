import { describe, expect, it } from 'vitest';
import { calculateDuration, formatDate, formatDateLong, parseCalendarDate } from '../lib/utils';

describe('calendar utilities', () => {
  it('formats date-only values without timezone drift', () => {
    expect(formatDate('2024-01-01', 'en')).toBe('Jan 2024');
    expect(formatDateLong('2024-01-01', 'en')).toBe('January 1, 2024');
    expect(formatDateLong('2024-01-01', 'id')).toContain('2024');
  });

  it('calculates calendar durations and rejects invalid dates', () => {
    expect(calculateDuration('2020-08-01', '2024-07-01', 'en')).toBe('3 yr 11 mo');
    expect(calculateDuration('2020-08-01', '2024-07-01', 'id')).toBe('3 tahun 11 bulan');
    expect(() => parseCalendarDate('2024-02-30')).toThrow('Invalid calendar date');
  });
});
