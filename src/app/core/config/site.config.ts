export const SITE = {
  name: 'StudiaItalia',
  /**
   * Public origin without trailing slash, e.g. "https://example.org".
   * Empty until the domain is chosen: canonical and hreflang links are then omitted.
   */
  url: '',
  /** Academic year students are preparing. */
  targetYear: '2027/28',
  /** Academic year of the latest official rules used as reference. */
  rulesYear: '2026/27',
} as const;
