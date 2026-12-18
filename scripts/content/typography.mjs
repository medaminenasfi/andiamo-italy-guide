const NBSP = '\u00a0';

/** French typography, so writers can type plain quotes and spaces. */
export function frenchTypography(text) {
  return text
    .replace(/(\p{L})'(?=[\p{L}«\d*])/gu, '$1’')
    .replace(/ (?=[:;?!»€%](?!-))/g, NBSP)
    .replace(/« /g, `«${NBSP}`)
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`);
}

export function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}
