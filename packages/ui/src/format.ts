/** "8 min read". Shared by every component that shows reading time. */
export const readingTimeLabel = (minutes: number) => `${Math.max(1, Math.round(minutes))} min read`;
