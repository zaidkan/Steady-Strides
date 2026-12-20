import { owner, pending, ui } from '../content/helpers';
import { SITE_URL } from '../lib/env';
import { features, type PageFlag } from './features';

export type RouteId =
  | 'home'
  | 'about'
  | 'approach'
  | 'why'
  | 'involved'
  | 'contact'
  | 'privacy'
  | 'accessibility'
  | 'terms'
  | 'thanks'
  | 'notfound'
  | PageFlag;

interface RouteDef {
  id: RouteId;
  path: string;
  navLabel?: string;
  inNav: boolean;
  inFooter: boolean;
  indexable: boolean;
  flag?: PageFlag;
  entrypoint?: string;
}

export const routes: readonly RouteDef[] = [
  {
    id: 'home',
    path: '/',
    navLabel: owner('Home'),
    inNav: true,
    inFooter: true,
    indexable: true,
  },
  {
    id: 'about',
    path: '/about/',
    navLabel: owner('About'),
    inNav: true,
    inFooter: true,
    indexable: true,
  },
  {
    id: 'approach',
    path: '/approach/',
    navLabel: owner('Our Approach'),
    inNav: true,
    inFooter: true,
    indexable: true,
  },
  {
    id: 'why',
    path: '/why-it-matters/',
    navLabel: owner('Why It Matters'),
    inNav: true,
    inFooter: true,
    indexable: true,
  },
  {
    id: 'involved',
    path: '/get-involved/',
    navLabel: owner('Get Involved'),
    inNav: true,
    inFooter: true,
    indexable: true,
  },
  {
    id: 'contact',
    path: '/contact/',
    navLabel: owner('Contact'),
    inNav: true,
    inFooter: true,
    indexable: true,
  },
  {
    id: 'privacy',
    path: '/privacy/',
    navLabel: ui('Privacy'),
    inNav: false,
    inFooter: true,
    indexable: true,
  },
  {
    id: 'accessibility',
    path: '/accessibility/',
    navLabel: ui('Accessibility'),
    inNav: false,
    inFooter: true,
    indexable: true,
  },
  {
    id: 'terms',
    path: '/terms/',
    navLabel: ui('Terms of Use'),
    inNav: false,
    inFooter: true,
    indexable: true,
  },
  {
    id: 'thanks',
    path: '/thanks/',
    inNav: false,
    inFooter: false,
    indexable: false,
  },
  {
    id: 'notfound',
    path: '/404',
    inNav: false,
    inFooter: false,
    indexable: false,
  },
  {
    id: 'resources',
    path: '/resources/',
    navLabel: pending('Resources'),
    inNav: false,
    inFooter: true,
    indexable: true,
    flag: 'resources',
    entrypoint: './src/future/resources.astro',
  },
  {
    id: 'news',
    path: '/news/',
    navLabel: pending('News'),
    inNav: false,
    inFooter: true,
    indexable: true,
    flag: 'news',
    entrypoint: './src/future/news.astro',
  },
  {
    id: 'events',
    path: '/events/',
    navLabel: pending('Events'),
    inNav: false,
    inFooter: true,
    indexable: true,
    flag: 'events',
    entrypoint: './src/future/events.astro',
  },
  {
    id: 'reports',
    path: '/reports/',
    navLabel: pending('Reports and financials'),
    inNav: false,
    inFooter: true,
    indexable: true,
    flag: 'reports',
    entrypoint: './src/future/reports.astro',
  },
];

function getRoute(id: RouteId): RouteDef {
  const route = routes.find((entry) => entry.id === id);
  if (!route) throw new Error(`Unknown route "${id}"`);
  return route;
}

function routeEnabled({ flag }: RouteDef): boolean {
  return flag === undefined || features[flag];
}

export function isEnabled(id: RouteId): boolean {
  return routeEnabled(getRoute(id));
}

export function href(id: RouteId, hash?: string): string {
  const route = getRoute(id);
  if (!routeEnabled(route))
    throw new Error(`Route "${id}" is disabled by features.${route.flag}`);
  return hash ? `${route.path}#${hash.replace(/^#/, '')}` : route.path;
}

export const navRoutes = routes.filter(
  (route) => route.inNav && routeEnabled(route),
);
export const footerRoutes = routes.filter(
  (route) => route.inFooter && routeEnabled(route),
);

export function sitemapFilter(url: string): boolean {
  const pathname = new URL(url, SITE_URL).pathname.replace(/\/$/, '');
  return routes.some(
    (route) =>
      route.indexable &&
      route.path.replace(/\/$/, '') === pathname &&
      routeEnabled(route),
  );
}
