import type { ClaimEntry, Source, SourceId } from './types';

// Design §3.5 records the last link check for the five known URLs.
const candidateLinkCheck = '2026-12-18';

export const sources: Record<SourceId, Source> = {
  'cdc-appalachia': {
    id: 'cdc-appalachia',
    publisher: 'Centers for Disease Control and Prevention',
    title: null,
    year: null,
    url: 'https://cdc.gov/diabetes/health-equity/improving-health-appalachia.html',
    accessed: candidateLinkCheck,
  },
  'ohio-u-diabetes-belt': {
    id: 'ohio-u-diabetes-belt',
    publisher: 'Ohio University',
    title: null,
    year: null,
    url: 'https://news.ohio.edu/news/2024/03/revolutionizing-diabetes-care-ohio-universitys-impact-appalachian-diabetes-belt',
    accessed: candidateLinkCheck,
  },
  'jom-endocrinologist': {
    id: 'jom-endocrinologist',
    publisher: 'Journal of Osteopathic Medicine',
    title: null,
    year: null,
    url: 'https://jom.osteopathic.org/abstract/disparities-in-endocrinologist-distribution-and-diabetes-outcomes-in-appalachian-and-non-appalachian-counties-of-ohio/',
    accessed: candidateLinkCheck,
  },
  'kff-diabetes-deaths': {
    id: 'kff-diabetes-deaths',
    publisher: 'KFF',
    title: null,
    year: null,
    url: 'https://www.kff.org/state-health-policy-data/state-indicator/diabetes-deaths-and-death-rates-per-100000/',
    accessed: candidateLinkCheck,
  },
  'ahr-diabetes-oh': {
    id: 'ahr-diabetes-oh',
    publisher: "America's Health Rankings",
    title: null,
    year: null,
    url: 'https://www.americashealthrankings.org/explore/measures/Diabetes/OH',
    accessed: candidateLinkCheck,
  },
  'ohio-alliance-vinton': {
    id: 'ohio-alliance-vinton',
    publisher: 'OHIO Alliance for Population Health',
    title: null,
    year: null,
    url: null,
    accessed: null,
  },
};

export const claims: ClaimEntry[] = [];
