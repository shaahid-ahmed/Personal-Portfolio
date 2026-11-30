# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers filling software engineering, machine learning and quantitative research roles. They are scanning for fit: they should grasp the owner's strengths quickly, then open the GitHub profile or make contact.

The three role families carry equal weight. A visitor from any one of them should find the evidence relevant to their role without reading through the other two first.

## Product Purpose

The single-page personal portfolio of Shaahid Ahmed Nadeem. It presents education, work, research, teaching, projects, hackathons, publications and technical skills.

Success is a visitor who understands the owner's strengths quickly and then opens GitHub or gets in touch.

## Positioning

An NYU M.S. Computer Science student (Sep 2025 to May 2027) whose record spans research internships at Samsung R&D Institute, IIT Madras and NIT Tiruchirappalli, an IEEE Access paper and two IEEE conference publications, a software development internship at Amazon Web Services (May to Aug 2026), industrial toolpath optimisation work, data science teaching and hackathon builds.

## Operating Context

- Visitors scan this page quickly, often alongside many others, and may arrive on a laptop or a phone.
- The next steps off the page are GitHub, LinkedIn, email, linked project repositories and demos, and the IEEE publication pages.

## Capabilities and Constraints

- Next.js (App Router) and Tailwind CSS, one route. Page content lives in `src/data/content.js`.
- Project star counts and missing demo links are filled in at runtime from the public GitHub API; the page must remain complete when that request fails.
- Projects can be filtered by role: Software, ML, and Quant & Optimization. A project may belong to several roles, and each keeps its original category in the content file. The three role phrases in the tagline link to the matching filter, and the chosen role is held in the address (`?role=`).
- No metrics, claims, projects or links may be invented. Facts come from the existing content or from the owner.
- No résumé is linked. One may be added later at `public/resume.pdf`.

## Brand Commitments

- Name: Shaahid Ahmed Nadeem. The navigation mark reads "SAN."
- The light teal identity is binding. Work on the page refines it and does not redesign it.
- All existing content is kept.
- Contact copy invites conversation and makes no statement about availability. Do not add statements about current or future employers unless the owner asks.

## Evidence on Hand

- Content: `src/data/content.js` (two degrees, two industry internships, three research internships, three teaching roles, eighteen projects (one in a private repository, shown without a link), two hackathons, three publications, skill lists).
- External proof: public GitHub repositories, one live project demo (AI Signals), three IEEE Xplore publication links.
- Imagery: `public/beach.jpg` only.
- Icons: an "S." mark in `public/favicon.ico`, `src/app/icon.png` and `src/app/apple-icon.png`.
- Absent, and not to be fabricated: project screenshots, a portrait, testimonials, a résumé file, a social preview image, a confirmed public site URL (the metadata and README name different Vercel addresses).

## Product Principles

1. Strengths are legible within a quick scan, with the strongest evidence stated plainly.
2. Software engineering, machine learning and quantitative research readers are served equally.
3. Every claim traces to the owner's content or an external link.
4. Opening GitHub or making contact is always an easy next step.
5. Refine the existing identity; do not replace it.

## Accessibility & Inclusion

WCAG 2.2 AA is the working target. This is an assumed default; the owner has not stated a requirement.
