# EduBridge Learning: landing page

Design prototype. Plain HTML, CSS and JavaScript, no build step: open `index.html`, which goes to V5.1, the current version.

- `v5.1/`: the current design. It also uses `v4/v4.css` and `shared/`, so keep both
- `v1/` to `v5/`: older designs, kept at their own links and not linked from V5.1. Take them offline before launch
- `v1/`: the violet design
- `v2/`: the light design (`v2.css` holds its own styles)
- `shared/`: used by both versions: images, fonts, base styles, the course list (`courses.js`) and the course pages
- `shared/flow.css` and `shared/flow.js`: the sections added for the flow review. Photos and logos in `shared/assets/real` come from edubridgeindia.com and bridgebeyond.in
- `about.html` in each version is the About us page
- In each version, `courses.html` is the course list and `courses.html#java` opens one course

`shared/version.js` is the switcher between versions. Only V1 to V5 load it.
A change in `shared/` affects every version.

Before launch, remove the `noindex` line in each V5.1 page.

The more polished design from before the flow review is in commit `644c8ca`.

`register/` is the sign-up for every version: a link to `../register/index.html` opens the popup, and phones get the full page. It is a preview: nothing is sent or saved.

The dashboard is a separate repo and Vercel project (EBLearning). `vercel.json` shows it under `/app`, so both share one address.

Scores, job matches and other figures are examples or still to be approved.

Credits: IconaMoon icons, GSAP, Source Serif 4 and Source Sans 3 (OFL), interview video from Pexels.
