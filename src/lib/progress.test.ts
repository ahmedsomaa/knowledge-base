import { expect, test } from 'bun:test';
import { describe, emptyProgress, parseProgress } from './progress';

test('an export reads back', () => {
  const progress = { ...emptyProgress(), lessons: { 'a/b': {} } };
  expect(parseProgress(JSON.stringify(progress))).toEqual(progress);
  expect(describe(progress)).toBe('1 lesson, 0 answers');
});

test('other files are refused', () => {
  for (const text of ['', 'hello', 'null', '[]', '{}', '{"app":"my-knowledge-base","version":2}']) {
    expect(parseProgress(text)).toBeNull();
  }
  expect(parseProgress(JSON.stringify({ ...emptyProgress(), lessons: [] }))).toBeNull();
});
