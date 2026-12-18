import { href } from '../../config/routes';
import { owner, ui } from '../helpers';
import { site } from '../site';
import type { NotFoundContent } from '../types';

const h1 = ui("We can't find that page.");
const body = ui('The link may be old or mistyped. Try one of these:');

export const notfound = {
  h1,
  body,
  seo: { title: h1, description: body },
  links: [
    { label: owner('Home'), href: href('home') },
    { label: site.cta.getInvolved, href: href('involved') },
    { label: site.cta.contact, href: href('contact') },
  ],
} satisfies NotFoundContent;
