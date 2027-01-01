import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every collection is strict: a missing or misspelled field stops the build.
const md = (folder: string, pattern = '**/*.md') =>
  glob({ pattern, base: `./src/content/${folder}` });

/** YYYY or YYYY-MM */
const date = z.coerce.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'Use YYYY or YYYY-MM');
/** Which CV views should emphasise this item */
const focus = z.array(z.enum(['software', 'infrastructure'])).default([]);
const highlights = z.array(z.strictObject({ text: z.string(), focus })).default([]);
const links = z.array(z.strictObject({ label: z.string(), url: z.url() })).default([]);

export const collections = {
  experience: defineCollection({
    loader: md('experience'),
    schema: z.strictObject({
      role: z.string(),
      organisation: z.string(),
      location: z.string().optional(),
      type: z.string().optional(),
      start: date.optional(),
      end: date.optional(),
      highlights,
    }),
  }),
  education: defineCollection({
    loader: md('education'),
    schema: z.strictObject({
      title: z.string(),
      institution: z.string(),
      location: z.string().optional(),
      start: date.optional(),
      end: date.optional(),
      grade: z.string().optional(),
      details: z.array(z.string()).default([]),
    }),
  }),
  certifications: defineCollection({
    loader: md('certifications'),
    schema: z.strictObject({
      title: z.string(),
      issuer: z.string(),
      status: z.enum(['held', 'studying', 'enrolled']),
      note: z.string().optional(),
      link: z.url().optional(),
      order: z.number(),
      focus,
    }),
  }),
  projects: defineCollection({
    loader: md('projects'),
    schema: z.strictObject({
      title: z.string(),
      period: z.string().optional(),
      order: z.number(),
      summary: z.string(),
      highlights,
      links,
      focus,
    }),
  }),
  writing: defineCollection({
    loader: md('writing'),
    schema: z.strictObject({
      title: z.string(),
      order: z.number(),
      summary: z.string(),
      link: z.url().optional(),
    }),
  }),
  publications: defineCollection({
    loader: md('publications'),
    schema: z.strictObject({
      title: z.string(),
      kind: z.enum(['thesis', 'paper']),
      year: z.number(),
      authors: z.string().optional(),
      venue: z.string(),
      description: z.string().optional(),
      link: z.url().optional(),
    }),
  }),
  presentations: defineCollection({
    loader: md('presentations'),
    schema: z.strictObject({
      title: z.string(),
      year: z.number(),
      coauthors: z.string().optional(),
      conference: z.string(),
      place: z.string(),
      note: z.string().optional(),
      link: z.url().optional(),
    }),
  }),
  volunteering: defineCollection({
    loader: md('volunteering'),
    schema: z.strictObject({
      role: z.string(),
      organisation: z.string().optional(),
      period: z.string().optional(),
      sortYear: z.number(),
    }),
  }),
  hikes: defineCollection({
    loader: md('hikes'),
    schema: z.strictObject({
      title: z.string(),
      years: z.string(),
      sortYear: z.number(),
      duration: z.string().optional(),
      links,
      /** Optional photos in photos/hikes/ */
      photos: z
        .array(
          z.strictObject({
            file: z.string(),
            alt: z.string(),
            caption: z.string().optional(),
            /** Shown under the photo; only for photos Udana took */
            credit: z.string().optional(),
          }),
        )
        .default([]),
    }),
  }),
  albums: defineCollection({
    loader: md('albums', '*/index.md'),
    schema: z.strictObject({
      title: z.string(),
      order: z.number(),
      description: z.string(),
      photos: z
        .array(
          z.strictObject({
            file: z.string(),
            alt: z.string().optional(),
            caption: z.string().optional(),
          }),
        )
        .default([]),
    }),
  }),
};
