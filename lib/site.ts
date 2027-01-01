/**
 * Single source of truth for site identity, attribution, and external links.
 * Used by UI components, metadata files, and generated social cards.
 */

export const SITE_NAME = 'Nuskha';
export const SITE_URL = 'https://nuskha.hmsaeed.com';

export const SITE_TITLE = 'Nuskha — Offline OPD & Homoeopathic Reference Library';
export const SITE_DESCRIPTION =
  'Keep patient records, write prescriptions and search homoeopathic reference books offline on Windows. Look up symptoms in English, Urdu or Roman Urdu.';

export const GITHUB_URL = 'https://github.com/hmsaeed-dev/nuskha-clinic';
export const GITHUB_PROFILE_URL = 'https://github.com/hmsaeed-dev';

export const AUTHOR = {
  name: 'HMSaeed',
  url: 'https://hmsaeed.com',
  github: GITHUB_PROFILE_URL,
} as const;
