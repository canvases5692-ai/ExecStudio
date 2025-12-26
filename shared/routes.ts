import { z } from 'zod';
import { projects, solutions, stats, clients, industries } from './schema';

export const api = {
  content: {
    getAll: {
      method: 'GET' as const,
      path: '/api/content',
      responses: {
        200: z.object({
          projects: z.array(z.custom<typeof projects.$inferSelect>()),
          solutions: z.array(z.custom<typeof solutions.$inferSelect>()),
          stats: z.array(z.custom<typeof stats.$inferSelect>()),
          clients: z.array(z.custom<typeof clients.$inferSelect>()),
          industries: z.array(z.custom<typeof industries.$inferSelect>()),
        }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type ContentResponse = z.infer<typeof api.content.getAll.responses[200]>;
