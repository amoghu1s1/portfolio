// Shared helpers for the blogs / projects / reviews collections.
//
// The structural types below intentionally avoid importing generated
// `astro:content` types so this module typechecks standalone; real
// CollectionEntry values are structurally compatible with them.

export interface BlogDataLike {
  draft?: boolean | null;
  date?: Date | string | number;
}

export interface BlogEntryLike {
  data: BlogDataLike;
}

export interface DatedEntryLike {
  data: { date: Date | string | number };
}

type DateInput = Date | string | number;

/** Words per minute assumed by `readingTimeFromMarkdown`. */
export const READING_WORDS_PER_MINUTE = 200;

function resolveDate(value: DateInput): Date {
  return value instanceof Date ? value : new Date(value);
}

/**
 * True when a blog entry should be published (i.e. it is not a draft).
 * Accepts a full collection entry (`{ data: { draft } }`) or a bare
 * frontmatter data object (`{ draft }`).
 */
export function isPublishedBlog(
  entry: BlogEntryLike | BlogDataLike,
): boolean {
  const data: BlogDataLike =
    entry != null &&
    typeof entry === 'object' &&
    'data' in entry &&
    (entry as BlogEntryLike).data != null
      ? (entry as BlogEntryLike).data
      : (entry as BlogDataLike);
  return data?.draft !== true;
}

/**
 * Returns a new array of entries sorted newest-first by `data.date`.
 * The input array is not mutated.
 */
export function sortByDateDesc<T extends DatedEntryLike>(
  entries: readonly T[],
): T[] {
  return [...entries].sort(
    (a, b) => resolveDate(b.data.date).getTime() - resolveDate(a.data.date).getTime(),
  );
}

/** Formats a date as e.g. `Dec 2026` (UTC, so date-only values never shift). */
export function formatMonthYear(d: DateInput): string {
  const date = resolveDate(d);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** Formats a date as e.g. `Dec 13, 2026` (UTC, so date-only values never shift). */
export function formatFullDate(d: DateInput): string {
  const date = resolveDate(d);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/**
 * Slugifies a tag for use in URLs: `Open Source!` -> `open-source`.
 * Lowercases, strips accents, and collapses runs of non-alphanumerics
 * into single hyphens.
 */
export function slugifyTag(tag: string): string {
  return tag
    .normalize('NFD')
    // Strip combining marks (accents) left behind by NFD decomposition.
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Estimates reading time in whole minutes (minimum 1) at 200 wpm.
 *
 * Fenced code blocks are stripped entirely, then markdown tokens
 * (heading/list markers, emphasis, links, HTML tags, ...) are removed
 * before counting words, so code and markup never inflate the count.
 */
export function readingTimeFromMarkdown(
  body: string | null | undefined,
): number {
  if (body == null || body.trim() === '') return 1;

  let text = body;

  // Drop a leading frontmatter block if one slipped through.
  text = text.replace(/^\uFEFF?---[^\S\r\n]*\r?\n[\s\S]*?\r?\n---[^\S\r\n]*\r?\n?/, '');

  // Strip fenced code blocks (``` and ~~~), including an unclosed fence.
  text = text.replace(/```[\s\S]*?```/g, ' ');
  text = text.replace(/~~~[\s\S]*?~~~/g, ' ');
  text = text.replace(/```[\s\S]*$/g, ' ');
  text = text.replace(/~~~[\s\S]*$/g, ' ');

  // Images keep their alt text; links keep their visible text.
  text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, ' $1 ');
  text = text.replace(/\[([^\]]*)\]\([^)]*\)/g, ' $1 ');
  text = text.replace(/\[([^\]]*)\]\[[^\]]*\]/g, ' $1 ');

  // Inline code: drop the backticks, keep the words as prose tokens are
  // already excluded above only for fenced blocks.
  text = text.replace(/`([^`]*)`/g, ' $1 ');

  // Raw HTML (e.g. <span class="markline">…</span>): keep inner text.
  text = text.replace(/<[^>]*>/g, ' ');

  // Markdown punctuation tokens: emphasis, headings, quotes, rules, tables.
  text = text.replace(/[*_~`#>|]/g, ' ');
  text = text.replace(/^\s*(?:[-+]\s+|\d+[.)]\s+)/gm, ' ');

  const words = text
    .split(/\s+/)
    .filter((token) => /[\p{L}\p{N}]/u.test(token)).length;

  return Math.max(1, Math.ceil(words / READING_WORDS_PER_MINUTE));
}
