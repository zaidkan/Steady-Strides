export const features = {
  resources: false,
  news: false,
  events: false,
  reports: false,
  donations: false,
  irsApproved: false,
} as const satisfies Record<string, boolean>;

export type PageFlag = 'resources' | 'news' | 'events' | 'reports';
