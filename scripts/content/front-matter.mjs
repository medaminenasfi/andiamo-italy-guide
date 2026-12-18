// Front matter: `key: value` lines, plus lists of `- label | url` under a key with no value.
const PATTERN = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

export function parseFrontMatter(text) {
  const match = PATTERN.exec(text);
  if (!match) {
    throw new Error('missing front matter');
  }
  const data = {};
  let list = null;
  for (const line of match[1].split(/\r?\n/).filter((entry) => entry.trim())) {
    const item = /^\s*- (.+)$/.exec(line);
    const pair = /^(\w+):\s*(.*)$/.exec(line);
    if (item && list) {
      list.push(item[1].split(' | ').map((part) => part.trim()));
    } else if (pair) {
      const [, key, value] = pair;
      list = value ? null : [];
      data[key] = value || list;
    } else {
      throw new Error(`invalid front matter line: ${line}`);
    }
  }
  return { data, body: match[2].trim() };
}
