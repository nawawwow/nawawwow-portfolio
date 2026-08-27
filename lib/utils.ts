import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type CalendarDate = {
  year: number;
  month: number;
  day: number;
};

export function parseCalendarDate(value: string): CalendarDate {
  const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value);
  if (!match) {
    throw new Error(`Invalid calendar date: ${value}`);
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3] || 1);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error(`Invalid calendar date: ${value}`);
  }

  return { year, month, day };
}

function toUtcDate(value: string) {
  const { year, month, day } = parseCalendarDate(value);
  return new Date(Date.UTC(year, month - 1, day));
}

export function compareCalendarDates(left: string, right: string): number {
  return toUtcDate(left).getTime() - toUtcDate(right).getTime();
}

export function formatDate(date: string, locale: 'id' | 'en' = 'en') {
  return toUtcDate(date).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
  });
}

export function formatDateLong(date: string, locale: 'id' | 'en' = 'en') {
  return toUtcDate(date).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function calculateDuration(
  start: string,
  end: string | 'present',
  locale: 'id' | 'en' = 'en',
  now = new Date()
): string {
  const startDate = parseCalendarDate(start);
  const endDate =
    end === 'present'
      ? { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
      : parseCalendarDate(end);
  const months = (endDate.year - startDate.year) * 12 + (endDate.month - startDate.month);

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (months <= 0) {
    return locale === 'id' ? '0 bulan' : '0 mo';
  }
  if (years === 0) {
    return locale === 'id' ? `${months} bulan` : `${months} mo`;
  }
  if (remainingMonths === 0) {
    return locale === 'id' ? `${years} tahun` : `${years} yr`;
  }
  if (locale === 'id') {
    return `${years} tahun ${remainingMonths} bulan`;
  }
  return `${years} yr ${remainingMonths} mo`;
}
