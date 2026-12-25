# Feature map

| Feature | Route | Selectors |
| --- | --- | --- |
| Skip link and site navigation | All pages | `.skip-link`, `#main`, `[data-site-header] .menu-toggle` |
| Mobile contact and donation actions | All routes with a mobile CTA | `[data-mobile-cta-bar]` |
| Build notice | Preview pages | `.preview-notice summary` |
| Home newsletter signup | `/` | `form[name="newsletter"]`, `#home-signup-email`, `[data-form-summary]`, `[data-form-success]` |
| Contact form | `/contact/` | `form[name="contact"]`, `[data-form-summary]` |
| Volunteer and partner forms | `/get-involved/` | `form[name="volunteer"]`, `form[name="partner"]` |
