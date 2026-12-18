type PageFlag = 'resources' | 'news' | 'events' | 'reports';

export type RouteId =
  | 'home'
  | 'about'
  | 'approach'
  | 'why'
  | 'involved'
  | 'contact'
  | 'privacy'
  | 'thanks'
  | 'notfound'
  | PageFlag;

export interface RouteDef {
  id: RouteId;
  path: string;
  navLabel?: string;
  inNav: boolean;
  inFooter: boolean;
  indexable: boolean;
  flag?: PageFlag;
  entrypoint?: string;
}

export const sitemapFilter: (url: string) => boolean = () => true;
