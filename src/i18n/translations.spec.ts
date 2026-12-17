import ar from './ar.json';
import en from './en.json';
import fr from './fr.json';

function flatten(node: object, prefix = ''): Map<string, string> {
  const entries = Object.entries(node).flatMap(([key, value]): [string, string][] =>
    typeof value === 'string' ? [[prefix + key, value]] : [...flatten(value, `${prefix}${key}.`)],
  );
  return new Map(entries);
}

const placeholders = (text: string) => (text.match(/{{\w+}}/g) ?? []).sort();

describe.each([
  ['ar', ar],
  ['en', en],
])('%s translation', (_, translation) => {
  const reference = flatten(fr);
  const translated = flatten(translation);

  it('has exactly the same keys as French', () => {
    expect([...translated.keys()].sort()).toEqual([...reference.keys()].sort());
  });

  it('has no empty text and keeps the placeholders', () => {
    for (const [key, text] of translated) {
      expect(text.trim(), key).not.toBe('');
      expect(placeholders(text), key).toEqual(placeholders(reference.get(key) ?? ''));
    }
  });
});
