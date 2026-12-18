import { ui } from './helpers';
import type { ClaimEntry, Source, SourceId } from './types';

// Titles and available publication dates were read on the linked pages.
const browserCheckedOn = '2026-12-18';

export const sources: Record<SourceId, Source> = {
  'cdc-appalachia': {
    id: 'cdc-appalachia',
    publisher: 'Centers for Disease Control and Prevention',
    title: 'Improving Health in Appalachia',
    year: '2024',
    url: 'https://www.cdc.gov/diabetes/health-equity/improving-health-appalachia.html',
    accessed: browserCheckedOn,
  },
  'ohio-u-diabetes-belt': {
    id: 'ohio-u-diabetes-belt',
    publisher: 'Ohio University',
    title:
      "Revolutionizing diabetes care: Ohio University's impact on the Appalachian Diabetes Belt",
    year: '2024',
    url: 'https://news.ohio.edu/news/2024/03/revolutionizing-diabetes-care-ohio-universitys-impact-appalachian-diabetes-belt',
    accessed: browserCheckedOn,
  },
  'jom-endocrinologist': {
    id: 'jom-endocrinologist',
    publisher: 'Journal of Osteopathic Medicine',
    title:
      'Disparities in endocrinologist distribution and diabetes outcomes in Appalachian and non-Appalachian counties of Ohio',
    year: null,
    url: 'https://jom.osteopathic.org/abstract/disparities-in-endocrinologist-distribution-and-diabetes-outcomes-in-appalachian-and-non-appalachian-counties-of-ohio/',
    accessed: browserCheckedOn,
  },
  'kff-diabetes-deaths': {
    id: 'kff-diabetes-deaths',
    publisher: 'KFF',
    title: 'Diabetes Deaths and Death Rates per 100,000 Population',
    year: null,
    url: 'https://www.kff.org/state-health-policy-data/state-indicator/diabetes-deaths-and-death-rates-per-100000/',
    accessed: browserCheckedOn,
  },
  'ahr-diabetes-oh': {
    id: 'ahr-diabetes-oh',
    publisher: "America's Health Rankings",
    title: 'Diabetes in Ohio',
    year: null,
    url: 'https://www.americashealthrankings.org/explore/measures/Diabetes/OH',
    accessed: browserCheckedOn,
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

export const citationCopy = {
  unsourced: ui('Unsourced claim · OWNER-01'),
  missingLink: ui('Source link missing'),
  back: ui('Back to text'),
  heading: ui('Sources'),
  reference: (number: number, publisher: string) =>
    ui(`Source ${number}: ${publisher}`),
};
