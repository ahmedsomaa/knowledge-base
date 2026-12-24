import { expect, test } from 'bun:test';
import { parseChecklist } from './checklist';

test('reads ticked and open boxes, nothing else', () => {
  expect(parseChecklist('# T\n- [ ] run `x`\n- [x] done\n- plain\n')).toEqual([
    { done: false, text: 'run x' },
    { done: true, text: 'done' },
  ]);
});
