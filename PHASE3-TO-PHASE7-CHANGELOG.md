# Portfolio Upgrade — Phases 3 to 7

## Phase 3 — Skills
- Replaced subjective skill percentage bars with categorized technology tags.
- Kept only the technologies already listed in the project source.

## Phase 4 — Projects
- Preserved the redesigned project cards from the supplied Phase 4 archive.
- Retained the real PulseCare demo URL and used the public GitHub profile where repository-specific URLs were not supplied.

## Phase 5 — Achievements
- Improved card hierarchy, equal-height layout and readability without inventing credentials or certificate URLs.

## Phase 6 — Social & Contact
- Added safer external-link attributes, semantic form names, autocomplete, length limits and accessible validation messages.
- Corrected fallback messaging: opening an email app is not reported as a successful website submission.

## Phase 7 — Quality, SEO & Security
- Removed placeholder canonical and Open Graph image URLs rather than publishing a fake domain.
- Added reduced-motion support, focus-visible styling, responsive skill layout and dynamic footer year.
- Added backend request-size limit, basic contact rate limiting, field validation and security headers.
- Sitemap/robots comments explain where to add the real deployed domain.

## Before deployment
- Configure SMTP values in `backend/.env` using `.env.example`; never commit credentials.
- Replace the generic GitHub profile links on projects with exact repository URLs when available.
- Add the deployed domain to canonical/OG metadata, sitemap and robots.txt once the domain is known.
- Verify all achievement counts, course scores and dates against original certificates/profile records before publishing.
