/**
 * Single source of truth for site identity, attribution, and external links.
 * Used by UI components, metadata files, and generated social cards.
 */

export const SITE_NAME = 'Nuskha';
export const SITE_URL = 'https://nuskha.hmsaeed.com';

export const SITE_TITLE = 'Nuskha — Offline Homeopathic Clinic Software';
export const SITE_DESCRIPTION =
  'OPD software for homoeopathic doctors. Find patients, see past remedies and write prescriptions offline, with records kept on your own Windows PC.';

export const GITHUB_URL = 'https://github.com/hmsaeed-dev/nuskha-clinic';
export const GITHUB_PROFILE_URL = 'https://github.com/hmsaeed-dev';

export const AUTHOR = {
  name: 'HMSaeed',
  url: 'https://hmsaeed.com',
  github: GITHUB_PROFILE_URL,
} as const;
