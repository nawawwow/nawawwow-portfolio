import { certifications } from '@/data/certifications';
import { experiences } from '@/data/experience';
import { blogPosts, type BlogPost } from '@/data/posts';
import type { Skill } from '@/data/skills';
import { compareCalendarDates } from '@/lib/utils';

export const publishedPosts = blogPosts.filter((post) => post.status === 'published');

export const routablePostSlugs = ['life-after-bangkit'] as const;

export function isRoutablePost(slug: string) {
  return routablePostSlugs.includes(slug as (typeof routablePostSlugs)[number]);
}

export function selectRoutablePosts(posts: BlogPost[]) {
  return posts.filter((post) => isRoutablePost(post.slug));
}

export const routablePublishedPosts = selectRoutablePosts(publishedPosts);

export function sortPostsByDate(posts: BlogPost[]) {
  return [...posts].sort((left, right) => compareCalendarDates(right.date, left.date));
}

export const sortedPublishedPosts = sortPostsByDate(routablePublishedPosts);

export function getLatestPosts(limit = 3) {
  return sortedPublishedPosts.slice(0, limit);
}

function endDateKey(value: string | 'present') {
  return value === 'present' ? '9999-12-31' : value;
}

export const sortedExperiences = [...experiences].sort((left, right) => {
  const startOrder = compareCalendarDates(right.startDate, left.startDate);
  if (startOrder !== 0) return startOrder;
  return compareCalendarDates(endDateKey(right.endDate), endDateKey(left.endDate));
});

export const certificationCount = certifications.length;

export const skillLevelPercentages: Record<Skill['level'], number> = {
  expert: 100,
  advanced: 75,
  intermediate: 50,
  beginner: 25,
};
