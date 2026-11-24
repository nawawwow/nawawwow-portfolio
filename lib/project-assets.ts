import 'server-only';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { projects } from '@/data/projects';

const IMAGE_EXTENSIONS = ['png', 'webp', 'jpg', 'jpeg'] as const;

export function getAvailableProjectImages(): Record<string, string> {
  const publicDir = path.join(process.cwd(), 'public', 'projects');
  const map: Record<string, string> = {};

  for (const project of projects) {
    for (const ext of IMAGE_EXTENSIONS) {
      const candidate = path.join(publicDir, `${project.slug}.${ext}`);
      if (existsSync(candidate)) {
        map[project.slug] = `/projects/${project.slug}.${ext}`;
        break;
      }
    }
  }

  return map;
}
