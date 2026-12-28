import type { CollectionEntry } from 'astro:content';

/** An [ISI: ...] marker in the content means the real text is still missing. */
const filled = (...texts: string[]) => texts.every((text) => !text.includes('[ISI'));

/** Photos and videos stay off the site until they are complete, then show up by themselves. */
export const photoReady = (photo: CollectionEntry<'work'>['data']['photos'][number]) =>
  Boolean(photo.src) && filled(photo.alt, photo.caption);

export const videoReady = ({ data }: CollectionEntry<'videos'>) =>
  Boolean(data.youtubeId || data.link) && filled(data.title, data.year, data.roles, data.context);

export const designReady = ({ data }: CollectionEntry<'designs'>) =>
  filled(data.title, data.year ?? '', data.role, data.context, data.alt);
