import type { ImageMetadata } from 'astro';

export interface SeoEntry {
  title: string;
  description: string;
  titleExact?: boolean;
  ogImage?: string;
}

export interface Cta {
  label: string;
  href: string;
}

export type IconName =
  | 'education'
  | 'prevention'
  | 'mobility'
  | 'prevention-first'
  | 'literacy'
  | 'nutrition'
  | 'whole-health'
  | 'community'
  | 'culture'
  | 'external'
  | 'menu'
  | 'close'
  | 'mail'
  | 'phone'
  | 'location'
  | 'facebook'
  | 'instagram'
  | 'linkedin'
  | 'youtube'
  | 'x'
  | 'check'
  | 'alert'
  | 'calendar';

export type FlagId = `OWNER-${string}` | `AGENT-${string}`;

export type FormName = 'contact' | 'volunteer' | 'partner' | 'newsletter';

export interface FieldSchema {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  required: boolean;
  autocomplete?: string;
  maxLength?: number;
  rows?: number;
  options?: { value: string; label: string }[];
  prefillParam?: string;
  hint?: string;
}

export interface FormSchema {
  name: FormName;
  fields: FieldSchema[];
  submit: string;
  success: { heading: string; body: string };
  error: { heading: string; body: string; email: string | null };
}

export type SourceId =
  | 'cdc-appalachia'
  | 'ohio-u-diabetes-belt'
  | 'jom-endocrinologist'
  | 'kff-diabetes-deaths'
  | 'ahr-diabetes-oh'
  | 'ohio-alliance-vinton';

export interface Source {
  id: SourceId;
  publisher: string;
  title: string | null;
  year: string | null;
  url: string | null;
  accessed: string | null;
}

export type ClaimId =
  | 'appalachia-rates-mortality'
  | 'ohio-mortality-rank-18pct'
  | 'nine-of-ten-appalachia';

export interface ClaimEntry {
  id: ClaimId;
  text: string;
  sourceIds: SourceId[];
  status: 'verified' | 'needs-review' | 'blocked';
  verifiedBy?: `DN-${number}`;
  replacementSuggestion?: string;
}

export interface CitationIndex {
  numbers: ReadonlyMap<SourceId, number>;
  sourceIds: readonly SourceId[];
  claimIdsBySource: ReadonlyMap<SourceId, readonly ClaimId[]>;
}

export type PhotoKey =
  | 'homeHero'
  | 'homeJoin'
  | 'aboutStory'
  | 'approachHero'
  | 'involvedVolunteer'
  | 'involvedPartner';

export interface EventItem {
  title: string;
  date: string;
  town: string;
  venue: string;
  whatToBring?: string;
  signupUrl?: string;
}

export interface TeamMemberProps {
  name: string;
  title: string;
  bio: string;
  photo?: ImageMetadata;
  photoAlt?: string;
}

export interface HighlightTileProps {
  icon: IconName;
  title: string;
  body: string;
  headingLevel?: 3;
}

export interface FocusAreaItemProps {
  icon: IconName;
  title: string;
  body: string;
  headingLevel?: 3;
}

export interface HealthActionContent extends Cta {
  provider: string;
  description?: string;
  disclaimer: string;
}

interface PageContent {
  seo: SeoEntry;
  h1: string;
}

interface TextSection {
  heading: string;
  body: string;
}

interface ListSection {
  heading: string;
  items: string[];
}

export interface HomeContent extends PageContent {
  hero: {
    headline: string;
    sub: string;
    primary: Cta;
    secondary: Cta;
    image: PhotoKey | null;
  };
  whoWeAre: TextSection;
  highlights: { icon: IconName; title: string; body: string }[];
  callout: string;
  riskCheck: TextSection & { action: HealthActionContent };
  joinUs: TextSection & { cta: Cta; links: Cta[]; signup: TextSection };
}

export interface AboutContent extends PageContent {
  mission: TextSection;
  vision: TextSection;
  purpose: TextSection;
  whoWeServe: ListSection;
  storyHeading: string;
  story: string | null;
  teamHeading: string;
  team: TeamMemberProps[];
  nextSteps: Cta[];
}

export interface ApproachContent extends PageContent {
  intro: string;
  focusAreasHeading: string;
  focusAreas: FocusAreaItemProps[];
  upcoming: { heading: string; empty: string; signup: TextSection };
  events: EventItem[];
  tools: {
    heading: string;
    riskTest: HealthActionContent;
    dppLocator: HealthActionContent;
  };
  nextStep: Cta;
  nextStepLead: string;
}

export interface WhyContent extends PageContent {
  intro: string;
  claims: ClaimEntry[];
  beyondAppalachia: string;
  everydayLife: ListSection & { body: string };
  hitHardest: ListSection;
  goodNews: TextSection;
  callout: string;
  nextSteps: Cta[];
  sourcesHeading: string;
}

export interface InvolvedContent extends PageContent {
  intro: string;
  volunteer: TextSection;
  partner: TextSection;
  donate: TextSection & { comingSoon: string; signupLink: Cta };
  stayConnected: TextSection;
}

export interface ContactContent extends PageContent {
  intro: string;
  messageHeading: string;
  detailsHeading: string;
  involvedHint: { text: string; link: Cta };
}

export interface PrivacyContent extends PageContent {
  collection: TextSection;
  serverLogs: TextSection;
  age: TextSection;
  use: TextSection;
  storage: TextSection;
  sharing: TextSection;
  healthInformation: string;
  analytics: string;
  choices: TextSection;
  updated: string;
}

export interface ThanksContent extends PageContent {
  body: string;
  links: Cta[];
}

export interface NotFoundContent extends PageContent {
  body: string;
  links: Cta[];
}
