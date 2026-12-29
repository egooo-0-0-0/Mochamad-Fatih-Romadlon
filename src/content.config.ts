import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short name for cards, map labels and the next-project link. */
      shortTitle: z.string(),
      /** The stakes, without giving away how it was solved. Opens the project page. */
      hook: z.string(),
      /** The home page card: one or two sentences, then a figure and what it counts. */
      card: z.object({ text: z.string(), value: z.string(), label: z.string() }),
      client: z.string(),
      role: z.string(),
      team: z.string(),
      timeline: z.string(),
      outcome: z.string(),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      order: z.number(),
      place: z.string(),
      lat: z.number(),
      lon: z.number(),
      /** Real photo for the card and page header. Without it, a map of the location is drawn. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Id of an entry in videos.yaml, shown on the project page. */
      video: reference('videos').optional(),
      photos: z
        .array(z.object({ src: image().optional(), alt: z.string(), caption: z.string() }))
        .default([]),
      ndaMode: z
        .enum(['public', 'process-only', 'sanitised', 'password-gated', 'spec-work'])
        .default('public'),
    }),
});

const archive = defineCollection({
  loader: file('./src/content/archive/entries.yaml'),
  schema: ({ image }) => z.object({
    title: z.string(),
    photos: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).default([]),
    year: z.number().optional(),
    type: z.enum([
      'Work',
      'Award',
      'Shipped',
      'Experiment',
      'Writing',
      'Open Source',
      'Volunteer',
      'Organization',
      'Course',
    ]),
    tags: z.array(z.string()),
    outcome: z.string(),
    details: z.array(z.string()).default([]),
    link: z.url().optional(),
    linkLabel: z.string().optional(),
    videos: z.array(z.object({ url: z.url(), label: z.string() })).default([]),
    featured: z.boolean().default(false),
  }),
});

const videos = defineCollection({
  loader: file('./src/content/videos/videos.yaml'),
  schema: z.object({
    title: z.string(),
    year: z.string(),
    roles: z.string(),
    context: z.string(),
    /** The part after "watch?v=" in the YouTube address. */
    youtubeId: z.string().optional(),
    /** For a video that lives elsewhere, such as Instagram. Shown as a link, not a player. */
    link: z.object({ url: z.url(), site: z.string() }).optional(),
    featured: z.boolean().default(false),
  }),
});

const designs = defineCollection({
  loader: file('./src/content/designs/designs.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.string().optional(),
      role: z.string(),
      context: z.string(),
      order: z.number(),
      /** What was cropped or blurred, if anything. */
      note: z.string().optional(),
      src: image(),
      alt: z.string(),
      /** Takes two columns, with the text beside the image. */
      wide: z.boolean().default(false),
    }),
});

export const collections = { work, archive, videos, designs };
