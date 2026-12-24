export type Release = {
  version: string;
  date: string;
  title: string;
  summary: string;
  groups: Record<string, string[]>;
};

/** Reads a Keep a Changelog file. Plain lines under a version: first is its title, the rest its summary. */
export function parseChangelog(text: string): Release[] {
  const releases: Release[] = [];
  let release: Release | undefined;
  let items: string[] | undefined;
  for (const line of text.split('\n')) {
    const version = line.match(/^## \[(.+?)\](?: - (\S+))?/);
    if (version) {
      release = {
        version: version[1],
        date: version[2] ?? '',
        title: '',
        summary: '',
        groups: {},
      };
      releases.push(release);
      items = undefined;
    } else if (!release || /^\[.+\]: /.test(line)) continue;
    else if (line.startsWith('### ')) items = release.groups[line.slice(4).trim()] ??= [];
    else if (line.startsWith('- ')) items?.push(line.slice(2).trim());
    else if (line.trim() && !items) {
      if (release.title) release.summary = `${release.summary} ${line.trim()}`.trim();
      else release.title = line.trim();
    }
  }
  return releases.filter((r) => Object.values(r.groups).some((g) => g.length));
}

/** The only inline Markdown the changelog uses: code and http links. Everything else is escaped. */
export function inline(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');
}
