import { describe, expect, it } from 'vitest';
import { certifications } from '../data/certifications';
import { blogPosts } from '../data/posts';
import { experiences } from '../data/experience';
import { featuredProjects, projects } from '../data/projects';
import {
  certificationCount,
  getLatestPosts,
  isRoutablePost,
  publishedPosts,
  routablePublishedPosts,
  routablePostSlugs,
  selectRoutablePosts,
  skillLevelPercentages,
  sortPostsByDate,
  sortedPublishedPosts,
  sortedExperiences,
} from '../lib/content';
import { compareCalendarDates } from '../lib/utils';

describe('content selectors', () => {
  it('exposes only published posts and does not mutate source data', () => {
    const originalSlugs = blogPosts.map((post) => post.slug);
    const latestSlugs = getLatestPosts(3).map((post) => post.slug);

    expect(publishedPosts.every((post) => post.status === 'published')).toBe(true);
    expect(routablePublishedPosts).toEqual(publishedPosts);
    expect(routablePostSlugs).toEqual(['life-after-bangkit']);
    expect(
      selectRoutablePosts([
        ...blogPosts,
        { ...blogPosts[0], slug: 'future-unimplemented-post', status: 'published' },
      ]).map((post) => post.slug)
    ).toEqual(['life-after-bangkit']);
    expect(latestSlugs).toEqual(['life-after-bangkit']);
    expect(isRoutablePost('simulator-development-getting-started')).toBe(false);
    expect(blogPosts.map((post) => post.slug)).toEqual(originalSlugs);
  });

  it('keeps the published listing sorted by date', () => {
    const samplePosts = [
      { ...blogPosts[0], slug: 'old', date: '2023-01-01' },
      { ...blogPosts[0], slug: 'new', date: '2025-01-01' },
    ];

    expect(sortPostsByDate(samplePosts).map((post) => post.slug)).toEqual(['new', 'old']);
    expect(samplePosts.map((post) => post.slug)).toEqual(['old', 'new']);

    for (let index = 1; index < sortedPublishedPosts.length; index += 1) {
      expect(
        compareCalendarDates(sortedPublishedPosts[index - 1].date, sortedPublishedPosts[index].date)
      ).toBeGreaterThanOrEqual(0);
    }
  });

  it('sorts experiences newest first without mutating the source array', () => {
    const originalIds = experiences.map((experience) => experience.id);

    for (let index = 1; index < sortedExperiences.length; index += 1) {
      expect(
        compareCalendarDates(
          sortedExperiences[index - 1].startDate,
          sortedExperiences[index].startDate
        )
      ).toBeGreaterThanOrEqual(0);
    }

    expect(experiences.map((experience) => experience.id)).toEqual(originalIds);
  });

  it('derives counts and featured projects from canonical data', () => {
    expect(certificationCount).toBe(certifications.length);
    expect(featuredProjects).toEqual(projects.filter((project) => project.featured));
    expect(skillLevelPercentages).toEqual({
      expert: 100,
      advanced: 75,
      intermediate: 50,
      beginner: 25,
    });
  });
});
