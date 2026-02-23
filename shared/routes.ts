import { z } from 'zod';
import { insertPracticeSetSchema, insertQuestionSchema, practiceSets, questions } from './schema';

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
};

export const api = {
  practiceSets: {
    list: {
      method: 'GET' as const,
      path: '/api/practice-sets' as const,
      responses: {
        200: z.array(z.custom<typeof practiceSets.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/practice-sets/:id' as const,
      responses: {
        200: z.custom<typeof practiceSets.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/practice-sets' as const,
      input: insertPracticeSetSchema,
      responses: {
        201: z.custom<typeof practiceSets.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  questions: {
    listBySet: {
      method: 'GET' as const,
      path: '/api/practice-sets/:setId/questions' as const,
      responses: {
        200: z.array(z.custom<typeof questions.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/questions' as const,
      input: insertQuestionSchema,
      responses: {
        201: z.custom<typeof questions.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  },
  processPdf: {
    upload: {
      method: 'POST' as const,
      path: '/api/process-pdf' as const,
      responses: {
        200: z.object({ message: z.string(), practiceSetId: z.number() }),
        400: errorSchemas.validation,
        500: z.object({ message: z.string() })
      }
    }
  }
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
