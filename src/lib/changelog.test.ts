import { expect, test } from 'bun:test';
import { inline, parseChangelog } from './changelog';

test('reads versions, titles and groups', () => {
  const [next, first] = parseChangelog(
    [
      '# Changelog',
      '## [Unreleased]',
      '### Added',
      '- a',
      '### Changed',
      '- b',
      '### Added',
      '- c',
      '## [0.1.0] - 2026-12-07',
      'First version',
      'Home and topics.',
      '### Fixed',
      '- d',
      '[0.1.0]: https://example.com',
    ].join('\n'),
  );
  expect(next.groups).toEqual({ Added: ['a', 'c'], Changed: ['b'] });
  expect(first).toMatchObject({ date: '2026-12-07', title: 'First version' });
  expect(first.summary).toBe('Home and topics.');
  expect(parseChangelog('## [Unreleased]')).toEqual([]);
});

test('escapes HTML and renders code and links', () => {
  expect(inline('<b> `x` [y](https://a.b) [z](javascript:1)')).toBe(
    '&lt;b&gt; <code>x</code> <a href="https://a.b">y</a> [z](javascript:1)',
  );
});
