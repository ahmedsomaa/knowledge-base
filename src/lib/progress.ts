// The one place that knows how progress is stored in the browser and in an export file.
export const PROGRESS_KEY = 'kb:progress';
export const EXPORTED_KEY = 'kb:last-export';

export interface Progress {
  app: 'my-knowledge-base';
  version: 1;
  exportedAt?: string;
  lessons: Record<string, unknown>;
  answers: Record<string, unknown>;
}

export const emptyProgress = (): Progress => ({
  app: 'my-knowledge-base',
  version: 1,
  lessons: {},
  answers: {},
});

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Returns null for anything that is not a progress export. */
export function parseProgress(text: string): Progress | null {
  try {
    const data: unknown = JSON.parse(text);
    if (!isRecord(data) || data.app !== 'my-knowledge-base' || data.version !== 1) return null;
    if (!isRecord(data.lessons) || !isRecord(data.answers)) return null;
    return data as unknown as Progress;
  } catch {
    return null;
  }
}

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export const describe = (progress: Progress) =>
  `${count(Object.keys(progress.lessons).length, 'lesson')}, ${count(Object.keys(progress.answers).length, 'answer')}`;

/** The stored progress, or an empty one when nothing is saved or storage is blocked. */
export function loadProgress(): Progress {
  try {
    return parseProgress(localStorage.getItem(PROGRESS_KEY) ?? '') ?? emptyProgress();
  } catch {
    return emptyProgress();
  }
}

export const isDone = (progress: Progress, lesson: string) => lesson in progress.lessons;

export function setDone(progress: Progress, lesson: string, done: boolean): Progress {
  const lessons = { ...progress.lessons };
  if (done) lessons[lesson] = { done: new Date().toISOString() };
  else delete lessons[lesson];
  return { ...progress, lessons };
}
