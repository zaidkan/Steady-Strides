export const features = {
  resources: true,
  news: true,
  events: true,
  reports: true,
  donations: false,
  irsApproved: false,
} as const satisfies Record<string, boolean>;

export type PageFlag = 'resources' | 'news' | 'events' | 'reports';
