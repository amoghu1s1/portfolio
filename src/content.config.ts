import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blogs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blogs' }),
  schema: z.object({
    title: z.string(),
    dek: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    description: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    stack: z.string().optional(),
    tags: z.array(z.string()).default([]),
    status: z.enum(['wip', 'active', 'archived']).default('active'),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    repo: z.string().optional(),
    demo: z.string().optional(),
  }),
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['anime', 'game', 'movie']),
    genre: z.string().optional(),
    rating: z.number().min(0).max(10),
    creator: z.string().optional(),
    year: z.union([z.number(), z.string()]).optional(),
    date: z.coerce.date(),
    note: z.string(),
    cover: z.string().optional(),
    favorite: z.boolean().default(false),
  }),
});

export const collections = { blogs, projects, reviews };
