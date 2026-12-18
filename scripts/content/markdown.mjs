// Turns Markdown into the typed blocks described in src/app/core/models/content.ts.
// Extra syntax:
//   {officiel} {verifier} {temoignage}   inline verification badges
//   *terme*                              Italian term (marked up with lang="it")
//   > [!NOTE|TIP|WARNING|CAUTION] Titre  callout
//   > [!REDFLAGS]                        tickable warning signs, from a plain list
//   > [!DOCUMENTS]                       cards, from "- Titre | statut | forme | détail" items
import { Marked } from 'marked';
import { slugify } from './typography.mjs';

const CALLOUTS = { NOTE: 'info', TIP: 'tip', WARNING: 'warning', CAUTION: 'danger' };
export const STATUS_MARKS = {
  officiel: 'official',
  verifier: 'unverified',
  temoignage: 'testimony',
};

const marked = new Marked({
  gfm: true,
  renderer: {
    em({ tokens }) {
      return `<em lang="it">${this.parser.parseInline(tokens)}</em>`;
    },
    html({ text }) {
      throw new Error(`raw HTML is not allowed in content: ${text}`);
    },
  },
});

export function createMarkdown(badgeLabels) {
  const decorate = (html) =>
    html
      .replace(/\{(officiel|verifier|temoignage)\}/g, (_, mark) => {
        const status = STATUS_MARKS[mark];
        return `<span class="badge badge-${status}">${badgeLabels[status]}</span>`;
      })
      .replace(
        /[\u0600-\u06ff][\u0600-\u06ff ]*[\u0600-\u06ff]/g,
        '<span lang="ar" dir="rtl">$&</span>',
      );

  const inline = (text) => decorate(marked.parseInline(text.trim()));

  function toBlocks(source) {
    const blocks = [];
    const html = (value) => {
      const last = blocks.at(-1);
      if (last?.type === 'html') {
        last.html += value;
      } else {
        blocks.push({ type: 'html', html: value });
      }
    };
    for (const token of marked.lexer(source)) {
      if (token.type === 'space') {
        continue;
      }
      if (token.type === 'heading') {
        blocks.push(heading(token));
      } else if (token.type === 'table') {
        blocks.push({
          type: 'table',
          head: token.header.map((cell) => inline(cell.text)),
          rows: token.rows.map((row) => row.map((cell) => inline(cell.text))),
        });
      } else if (token.type === 'blockquote') {
        blocks.push(callout(token.text));
      } else {
        html(decorate(marked.parser([token])));
      }
    }
    return blocks;
  }

  function heading({ depth, text }) {
    if (depth !== 2 && depth !== 3) {
      throw new Error(`only ## and ### headings are allowed: ${text}`);
    }
    const plain = text.replace(/\{\w+\}|[*_]/g, '');
    return { type: 'heading', level: depth, id: slugify(plain), html: inline(text) };
  }

  function callout(text) {
    const match = /^\[!(\w+)\][ \u00a0]*(.*)\n?([\s\S]*)$/.exec(text);
    if (match?.[1] === 'DOCUMENTS') {
      return { type: 'documents', items: documents(match[3]) };
    }
    if (match?.[1] === 'REDFLAGS') {
      return { type: 'redFlags', items: listItems(match[3]).map(inline) };
    }
    const kind = CALLOUTS[match?.[1]];
    if (!kind || !match[2]) {
      throw new Error(`callout needs a known type and a title: ${text.slice(0, 60)}`);
    }
    return { type: 'callout', kind, title: match[2].trim(), blocks: toBlocks(match[3]) };
  }

  function listItems(text) {
    return text
      .split('\n')
      .filter((line) => line.startsWith('- '))
      .map((line) => line.slice(2));
  }

  function documents(text) {
    return listItems(text).map((line) => {
      const [title, mark, form, detail, ...rest] = line.split('|');
      if (detail === undefined || rest.length || (mark.trim() && !STATUS_MARKS[mark.trim()])) {
        throw new Error(`document must be "- Titre | statut | forme | détail": ${line}`);
      }
      return {
        title: title.trim(),
        status: STATUS_MARKS[mark.trim()] ?? null,
        form: form.trim(),
        html: inline(detail),
      };
    });
  }

  return { inline, toBlocks };
}
