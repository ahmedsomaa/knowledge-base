/** The "- [ ]" and "- [x]" lines of a Markdown file. */
export const parseChecklist = (markdown: string) =>
  [...markdown.matchAll(/^- \[([ xX])\] (.+)$/gm)].map(([, mark, text]) => ({
    done: mark !== ' ',
    text: text.replaceAll('`', ''),
  }));
