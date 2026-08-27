import type { LocalizedText } from '@/lib/i18n';

export type BlogPostFields = {
  slug: string;
  date: string;
  readingTime?: number;
  cover?: string;
  tags: string[];
  author: string;
};

export type BlogPost = BlogPostFields & {
  title: LocalizedText;
  excerpt: LocalizedText;
  status: 'published';
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'life-after-bangkit',
    title: {
      en: 'Life After Bangkit: A Journey of Growth and Innovation',
      id: 'Kehidupan Setelah Bangkit: Perjalanan Pertumbuhan dan Inovasi',
    },
    excerpt: {
      en: 'A reflective article about my journey after graduating from Bangkit Academy 2023 — the impact of the program on my professional growth, technical learning, and the next steps in my software development career.',
      id: 'Artikel reflektif tentang perjalanan saya setelah lulus dari Bangkit Academy 2023 — dampak program terhadap pertumbuhan profesional, pembelajaran teknis, dan langkah selanjutnya dalam karier pengembangan perangkat lunak.',
    },
    date: '2024-06-05',
    status: 'published',
    readingTime: 6,
    tags: ['Bangkit Academy', 'Cloud Computing', 'Career', 'Personal'],
    author: 'Ahmad Nawawi',
  },
];
