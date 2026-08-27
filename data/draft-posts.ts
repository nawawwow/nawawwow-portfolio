import 'server-only';
import type { BlogPostFields } from './posts';

export type DraftBlogPost = BlogPostFields & {
  title: string;
  excerpt: string;
  status: 'draft';
};

export const draftPosts: DraftBlogPost[] = [
  {
    slug: 'simulator-development-getting-started',
    title: 'Getting Started with Aviation Simulator Development',
    excerpt:
      'Notes from my first year as a Simulator Developer at PT. Falah Inovasi Teknologi — exploring the X-Plane 12 SDK, bridging low-level engines with modern UI, and building functional prototypes.',
    date: '2025-08-12',
    status: 'draft',
    readingTime: 8,
    tags: ['Simulator', 'X-Plane', 'C++', 'Aviation', 'Career'],
    author: 'Ahmad Nawawi',
  },
  {
    slug: 'building-tech-community-from-scratch',
    title: 'Building a Tech Community from Scratch: Lessons Learned',
    excerpt:
      'How I founded Komunitas Wibu TUP, scaled it to 211 members, and the leadership lessons I learned along the way. A practical guide for student community organizers.',
    date: '2024-10-15',
    status: 'draft',
    readingTime: 7,
    tags: ['Community', 'Leadership', 'Student Organizations', 'Personal'],
    author: 'Ahmad Nawawi',
  },
];
