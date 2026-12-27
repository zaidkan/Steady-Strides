# Feature map

| Feature | Route | Selectors |
| --- | --- | --- |
| Skip link and site navigation | All pages | `.skip-link`, `#main`, `[data-site-header] .menu-toggle` |
| Mobile contact and donation actions | All routes with a mobile CTA | `[data-mobile-cta-bar]` |
| Build notice | Preview pages | `.preview-notice summary` |
| Home newsletter signup | `/` | `form[name="newsletter"]`, `#home-signup-email`, `[data-form-summary]`, `[data-form-success]` |
| Image loading | Site logos on all pages and responsive photos where configured | `img[data-loading]` |
| Form submission pending | `/`, `/approach/`, `/contact/`, `/get-involved/` and enabled Events | `button[aria-busy="true"] [data-form-pending]`, `[data-form-status]` |
| Scroll-drawn path | `/` | `.path[data-motion]`, `[data-drawing]` while undrawn |
| Once-only reveals | `/`, `/about/`, `/approach/`, `/privacy/` | `[data-reveal] > [data-seen]` |
| Button press, ring and hover smile | All pages | `.button`, `.button::after`, `.button::before` |
| Contact form | `/contact/` | `form[name="contact"]`, `[data-form-summary]` |
| Volunteer and partner forms | `/get-involved/` | `form[name="volunteer"]`, `form[name="partner"]` |
