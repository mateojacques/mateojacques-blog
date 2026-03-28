/** Estimate reading time in minutes from raw text content. */
const WORDS_PER_MINUTE = 200;

export const getReadingTime = (text: string): number => {
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
};

/** Format a date as "YYYY-MM-DD". */
export const formatDate = (date: Date): string => {
  return date.toISOString().slice(0, 10);
};
