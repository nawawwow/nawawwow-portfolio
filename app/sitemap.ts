import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { routablePublishedPosts } from '@/lib/content';
import { siteUrl } from '@/lib/site';

function toUtcDate(value: string) {
  return new Date(`${value}T00:00:00.000Z`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = ['', '/about', '/projects', '/blog', '/contact'].map(
    (path) => ({
      url: `${siteUrl}${path}`,
    })
  );

  const projectRoutes = projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified: toUtcDate(project.date),
  }));

  const postRoutes = routablePublishedPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: toUtcDate(post.date),
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
