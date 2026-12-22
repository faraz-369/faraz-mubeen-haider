# Faraz Mubeen Haider: portfolio

**Live site:** https://faraz-mubeen-haider.vercel.app

Pushing to `main` publishes the site automatically through Vercel.

A Next.js site for Faraz Mubeen Haider, Backend & AI Systems Engineer. Every project, role and achievement links to evidence and carries a label showing how far it can be checked.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # type check
npm run build    # production build
```

## Pages

- `/`: selected work, how I engineer, experience, research, recognition, hackathons, skills, contact
- `/evidence`: filterable evidence library, engineering decisions, measurements and limits
- `/projects/[slug]`: project pages
- `/experience/[slug]`: experience and achievement stories

## Where content lives

| File | Holds |
| --- | --- |
| `components/profile.ts` | Name, job title, email, GitHub and LinkedIn links |
| `app/evidence/repository.ts` | Every evidence item, its status and its links |
| `app/projects/data.ts` | Project pages |
| `app/experience/data.ts` | Experience and recognition stories |
| `public/proof/` | Optimised evidence images |
| `public/evidence/` | Techloset, MUSTER and PortfolioPulse images |

The sitemap is built from these files.

## Evidence rules

- **Publicly verifiable:** a public page, repository, live app or issuer's site confirms it.
- **Supported by document:** a certificate, email, scoreboard or letter shows it.
- **Self-reported:** no independent proof is published.

Keep individual work separate from team results. Selection, acceptance or completion is not a win. Do not publish invite codes, private email addresses, salaries or other people's names from screenshots.

## Broker Copilot (MUSTER)

The page separates research, prospect interest and prototype demonstrations from commercial results. It does not claim paying customers, a pilot, revenue or production use. WhatsApp contact headers are redacted in the public images. The PortfolioPulse diagram is a conceptual illustration, not a screenshot.

## Before publishing

1. Run `npm run lint` and `npm run build`.
2. Open every external link.
3. Check dates, titles and self-reported figures against primary records.
4. Check screenshots for private details.
